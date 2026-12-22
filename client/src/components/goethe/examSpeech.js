import { getAudioContext } from './shared/examSounds';

let stopCurrent = null;
let analyser = null; // of the line being spoken
const samples = new Float32Array(512);

/** Loudness of the voice right now, 0–1, for the lip movement; null when it cannot be measured. */
export function speechLevel() {
  if (!analyser) return null;
  analyser.getFloatTimeDomainData(samples);
  return Math.min(1, Math.sqrt(samples.reduce((sum, v) => sum + v * v, 0) / samples.length) * 6);
}

export function stopSpeech() {
  stopCurrent?.();
  stopCurrent = null;
}

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Through the AudioContext: once a tap has unlocked it, phones let it play without a new tap. */
async function playInContext(audioBase64) {
  const ctx = getAudioContext();
  if (!ctx) throw new Error('no audio context');
  const bytes = Uint8Array.from(atob(audioBase64), (c) => c.charCodeAt(0));
  const buffer = await ctx.decodeAudioData(bytes.buffer);
  if (ctx.state !== 'running') await Promise.race([ctx.resume(), wait(800)]);
  if (ctx.state !== 'running') throw new Error('audio is locked');
  await new Promise((resolve) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    analyser = ctx.createAnalyser();
    analyser.fftSize = samples.length;
    source.connect(analyser).connect(ctx.destination);
    source.onended = () => {
      analyser = null;
      resolve();
    };
    stopCurrent = () => source.stop();
    source.start();
  });
}

function playInBrowserVoice(turn, level) {
  const synth = window.speechSynthesis;
  if (!synth?.getVoices().some((v) => v.lang.startsWith('de'))) return Promise.reject(new Error('no German voice'));
  return new Promise((resolve, reject) => {
    const u = new SpeechSynthesisUtterance(turn.text);
    u.lang = 'de-DE';
    u.rate = level === 'A2' ? 0.9 : 1;
    u.pitch = { examiner: 1.1, examiner2: 0.8 }[turn.role] || (turn.name === 'Sarah' ? 1.25 : 0.95);
    // Some browsers never report the end of an utterance.
    const guard = setTimeout(resolve, 4000 + turn.text.split(/\s+/).length * 700);
    u.onend = () => (clearTimeout(guard), resolve());
    u.onerror = (e) => (clearTimeout(guard), e.error === 'interrupted' || e.error === 'canceled' ? resolve() : reject(new Error(e.error)));
    stopCurrent = () => (clearTimeout(guard), synth.cancel(), resolve());
    synth.speak(u);
  });
}

/** Speaks one line. Resolves to false when this device could not play any sound. */
export async function playSpeech(turn, level) {
  stopSpeech();
  try {
    if (!turn.audioBase64) throw new Error('no audio');
    await playInContext(turn.audioBase64);
    return true;
  } catch {
    return playInBrowserVoice(turn, level).then(
      () => true,
      () => false
    );
  }
}
