import { useEffect, useRef, useState } from 'react';
import { nearVoiceConstraints } from '../../utils/micConstraints';
import { getAudioContext } from './shared/examSounds';

function pickMimeType() {
  if (typeof MediaRecorder === 'undefined') return null;
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
  return candidates.find((t) => MediaRecorder.isTypeSupported?.(t)) || '';
}

/**
 * Push-to-talk recorder. While recording, the browser's speech recognition
 * (where available) shows live German captions; the authoritative transcript
 * comes from Whisper on the server after stop().
 * stop() resolves with { blob, filename, url, heard } (url for later playback).
 * start({ silenceMs, onSilence }) opens the mic hands-free: onSilence fires
 * once the speaker has been quiet for silenceMs after saying something.
 * captions: false skips the browser's speech recognition (it beeps on Android).
 */
const TICK_MS = 100;

/** Reports the voice level (0–5) and the end of speech. Returns a stop function. */
function watchVoice(stream, { silenceMs, onSilence, onLevel, onHeard }) {
  const ctx = getAudioContext();
  if (!ctx) {
    onHeard(); // cannot measure: treat every recording as speech
    return () => {};
  }
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  source.connect(analyser);
  const samples = new Float32Array(analyser.fftSize);
  let floor = 0.003; // room noise, follows the quietest moments
  let voiced = 0;
  let quiet = 0;
  const id = setInterval(() => {
    analyser.getFloatTimeDomainData(samples);
    const rms = Math.sqrt(samples.reduce((sum, v) => sum + v * v, 0) / samples.length);
    floor = rms < floor ? rms * 0.3 + floor * 0.7 : Math.min(floor * 1.005, 0.012);
    const speaking = rms > Math.max(0.004, floor * 3);
    onLevel(speaking ? Math.min(5, 1 + Math.floor(rms * 40)) : 0);
    if (speaking) {
      voiced += TICK_MS;
      quiet = 0;
      if (voiced === 400) onHeard();
    } else {
      quiet += TICK_MS;
      if (silenceMs && voiced >= 400 && quiet === silenceMs) onSilence?.();
    }
  }, TICK_MS);
  return () => {
    clearInterval(id);
    source.disconnect();
  };
}

export function useSpeechRecorder() {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [liveCaption, setLiveCaption] = useState('');
  const [error, setError] = useState(null);
  const [level, setLevel] = useState(0);
  const heardRef = useRef(false);
  const unwatchRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const resolveRef = useRef(null);

  const cleanup = () => {
    clearInterval(timerRef.current);
    unwatchRef.current?.();
    unwatchRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    try {
      recognitionRef.current?.stop();
    } catch {
      // already stopped
    }
    recognitionRef.current = null;
  };

  useEffect(() => cleanup, []);

  const start = async ({ silenceMs = 0, onSilence, captions = true } = {}) => {
    setError(null);
    setLiveCaption('');
    setLevel(0);
    heardRef.current = false;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: nearVoiceConstraints() });
      streamRef.current = stream;
      const mimeType = pickMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => e.data.size > 0 && chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const type = recorder.mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type });
        const filename = type.includes('mp4') ? 'antwort.m4a' : 'antwort.webm';
        cleanup();
        resolveRef.current?.({ blob, filename, url: URL.createObjectURL(blob), heard: heardRef.current });
        resolveRef.current = null;
      };
      recorder.start(250);
      recorderRef.current = recorder;
      unwatchRef.current = watchVoice(stream, {
        silenceMs,
        onSilence,
        onLevel: setLevel,
        onHeard: () => {
          heardRef.current = true;
        },
      });
      setRecording(true);
      setSeconds(0);
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);

      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR && captions) {
        const rec = new SR();
        rec.lang = 'de-DE';
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = (e) => {
          let text = '';
          for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
          setLiveCaption(text);
        };
        rec.onerror = () => {};
        try {
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // live captions are optional
        }
      }
    } catch {
      cleanup();
      setError('Mikrofonzugriff nicht möglich. Bitte erlauben Sie den Zugriff im Browser oder nutzen Sie die Texteingabe.');
      return false;
    }
    return true;
  };

  const stop = () =>
    new Promise((resolve) => {
      const recorder = recorderRef.current;
      setRecording(false);
      if (!recorder || recorder.state === 'inactive') return resolve(null);
      resolveRef.current = resolve;
      recorder.stop();
    });

  return { recording, seconds, liveCaption, level, error, start, stop };
}
