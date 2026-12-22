import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import api, { startTestSession } from '../../api/client';
import { getPraedikat } from '../../data/goethe/goetheGradingRules';
import { Loader2, AlertCircle, Users, RotateCcw, DoorOpen, Flag } from 'lucide-react';
import ExamModeToggle from './shared/ExamModeToggle';
import FormatLoading from './shared/FormatLoading';
import BackToOverview from './shared/BackToOverview';
import ExamTimer from './shared/ExamTimer';
import { useCountdown } from './shared/useCountdown';
import ExamSetupBar from './shared/ExamSetupBar';
import BilingualInstructionBanner from './shared/BilingualInstructionBanner';
import TeilTabs from './shared/TeilTabs';
import { useExamMode } from './shared/useExamMode';
import { useGoetheFormat } from './shared/useGoetheFormat';
import { getAudioContext, playEndChime, playTurnChime } from './shared/examSounds';
import SpeakingTaskSheet, { SlideDeck } from './SpeakingTaskSheet';
import SpeakingReport from './SpeakingReport';
import ExamRoom from './ExamRoom';
import { playSpeech, stopSpeech, wait } from './examSpeech';
import { summarizeSpeaking } from './speakingScore';
import { useSpeechRecorder } from './useSpeechRecorder';
import { usePersistentState } from './shared/usePersistentState';

const PARTNERS = [
  { name: 'Florian', desc: 'aus Rumänien · ruhig und sachlich' },
  { name: 'Sarah', desc: 'aus Frankreich · lebhaft und kreativ' },
];

let turnSeq = 0;
const nextId = (prefix) => `${prefix}_${Date.now()}_${turnSeq++}`;

// Hands-free: how long a pause must be before an answer counts as finished.
const PAUSE_MS = { A2: 4000, B1: 3500, B2: 3000, C1: 3000 };
const TALK_PAUSE_MS = 12000;
// The examiners let a sentence finish, but not much more.
const GRACE_SECONDS = 30;

const RESTORED_PHASE = { sheets: 'setup', evaluating: 'exam' };
const withoutRecordings = (histories) =>
  Object.fromEntries(Object.entries(histories).map(([teil, turns]) => [teil, turns.map((turn) => ({ ...turn, audioUrl: null }))]));

/** Marks a Teil in which the candidate said nothing. */
const silentTeil = (teil) => ({
  silent: true,
  teilPoints: 0,
  teilMaxPoints: teil.criteria.reduce((sum, c) => sum + c.max, 0),
  bands: Object.fromEntries(teil.criteria.map((c) => [c.key, 'E'])),
  scores: Object.fromEntries(teil.criteria.map((c) => [c.key, 0])),
  maxScores: Object.fromEntries(teil.criteria.map((c) => [c.key, c.max])),
  verdict: 'In diesem Teil haben Sie nichts gesagt.',
});

/**
 * mock: { persistKey, onComplete(result) } when the room runs inside the full
 * Modellprüfung — the whole exam (sheets, notes, transcript) survives a refresh.
 */
export function SprechenExam({ level, onLevelChange, mock = null }) {
  const pk = mock?.persistKey || null;
  const keyOf = (name) => (pk ? `${pk}:${name}` : null);
  const { saveEvaluation, studentName } = useApp();
  const { isExam, isLearn } = useExamMode();
  const { format, error: formatError, retry } = useGoetheFormat(level);
  const sprechen = format?.sprechen;

  // setup | sheets | prep | exam | evaluating | report
  const [phase, setPhase] = usePersistentState(keyOf('phase'), 'setup', { revive: (p) => RESTORED_PHASE[p] || p });
  const [topic, setTopic] = useState('');
  const [partnerName, setPartnerName] = usePersistentState(keyOf('partner'), 'Florian');
  const [scope, setScope] = useState('all');
  const [sheets, setSheets] = usePersistentState(keyOf('sheets'), {});
  const [notes, setNotes] = usePersistentState(keyOf('notes'), {});
  const [prepTeil, setPrepTeil] = useState(1);
  const [prepPaused, setPrepPaused] = useState(false);
  const [examTeile, setExamTeile] = usePersistentState(keyOf('teile'), []);
  const [step, setStep] = usePersistentState(keyOf('step'), null); // the server's current exam step
  const [sessionId, setSessionId] = usePersistentState(keyOf('session'), null);
  const [viewTeil, setViewTeil] = useState(() => step?.teil || 0);
  const [handedOut, setHandedOut] = usePersistentState(keyOf('handedOut'), 0); // A2: sheets come during the exam
  const [histories, setHistories] = usePersistentState(keyOf('histories'), {}, { serialize: withoutRecordings });
  const [aiBusy, setAiBusy] = useState(false);
  const [speaking, setSpeaking] = useState(null); // examiner | examiner2 | partner | null
  const [caption, setCaption] = useState(null); // text of a line that could not be played
  const [reading, setReading] = useState(null); // { left } while a new Aufgabenblatt is being read
  const [yourTurn, setYourTurn] = useState(false);
  // After a refresh mid-exam: sound and microphone need a tap before they may start again.
  const [resume, setResume] = useState(() => phase === 'exam');
  const [failed, setFailed] = useState(null); // the request to repeat after an error
  const [tips, setTips] = useState([]);
  const [elapsed, setElapsed] = useState(0);
  const [clockOn, setClockOn] = useState(false);
  const [evaluations, setEvaluations] = usePersistentState(keyOf('evaluations'), {});
  const [error, setError] = useState(null);

  const recorder = useSpeechRecorder();
  const historiesRef = useRef(histories);
  const savedRef = useRef(false);
  const elapsedRef = useRef(0);
  const readingDoneRef = useRef(null);
  const lastLinesRef = useRef([]);
  const runRef = useRef(0); // changes when the exam is left, so late answers are ignored
  const submitRef = useRef(null);
  const missesRef = useRef(0);

  const teilOf = (nr) => sprechen?.teile.find((t) => t.teil === nr);

  useEffect(
    () => () => {
      runRef.current += 1;
      stopSpeech();
    },
    []
  );

  const resetClock = () => {
    elapsedRef.current = 0;
    setElapsed(0);
    setClockOn(false);
  };

  const pushTurns = (teil, turns) => {
    const next = { ...historiesRef.current, [teil]: [...(historiesRef.current[teil] || []), ...turns] };
    historiesRef.current = next;
    setHistories(next);
  };

  /** Speaks the lines one after the other; a handout pauses for the reading time. */
  const playItems = async (items) => {
    const run = runRef.current;
    for (const item of items) {
      if (run !== runRef.current) return false;
      setViewTeil(item.teil);
      if (item.handout) {
        setHandedOut((n) => Math.max(n, item.handout));
        let skipped = false;
        readingDoneRef.current = () => {
          skipped = true;
        };
        for (let left = item.seconds; left > 0 && !skipped && run === runRef.current; left -= 0.25) {
          setReading({ left: Math.ceil(left) });
          await wait(250);
        }
        setReading(null);
        continue;
      }
      setSpeaking(item.role);
      if (!(await playSpeech(item, level)) && run === runRef.current) {
        setCaption(`${item.name}: ${item.text}`);
        await wait(1500 + item.text.length * 55);
        setCaption(null);
      }
      if (run === runRef.current) setSpeaking(null);
      await wait(300);
    }
    return run === runRef.current;
  };

  /**
   * One exam counts as one use, however many requests it takes. A session whose
   * exam never started is used again; a new one is only bought when it ran out.
   */
  const sessionHeaders = async () => {
    let id = sessionId;
    if (!id) {
      id = (await startTestSession('goethe-speaking')).sessionId;
      setSessionId(id);
    }
    return { 'x-test-session-id': id };
  };
  const errorText = (err, fallback) => {
    if (err.response?.status !== 402) return err.response?.data?.error || fallback;
    setSessionId(null);
    return err.response.data?.upgradeRequired === false
      ? 'Diese Prüfungssitzung ist abgelaufen. Ihre Antworten sind noch da. Wenn Sie weitermachen, zählt das als neue Prüfung.'
      : err.response.data?.error;
  };

  const markTeile = async (teile) => {
    setPhase('evaluating');
    setError(null);
    let headers;
    try {
      headers = await sessionHeaders();
    } catch (err) {
      setError(errorText(err, 'Die Verbindung zum Server ist abgebrochen.'));
      setPhase('report');
      return;
    }
    const results = await Promise.all(
      teile.map((teil) => {
        if (!(historiesRef.current[teil] || []).some((h) => h.speaker === 'candidate')) return [teil, silentTeil(teilOf(teil))];
        return api
          .post(
            '/goethe/speaking/finish-dialogue',
            {
              level,
              teil,
              topic,
              taskSheet: sheets[teil],
              history: historiesRef.current[teil].map(({ speaker, text }) => ({ speaker, text })),
              studentName: studentName || 'Student',
            },
            { headers }
          )
          .then((res) => [teil, res.data?.data])
          .catch((err) => {
            setError(errorText(err, 'Die Verbindung zum Server ist abgebrochen.'));
            return [teil, null];
          });
      })
    );
    setEvaluations((old) => ({ ...old, ...Object.fromEntries(results.filter(([, ev]) => ev)) }));
    setPhase('report');
  };

  const finishExam = async () => {
    runRef.current += 1;
    stopSpeech();
    if (recorder.recording) await recorder.stop();
    setYourTurn(false);
    setSpeaking(null);
    setReading(null);
    setResume(false);
    setFailed(null);
    if (!mock && !examTeile.some((t) => (historiesRef.current[t] || []).some((h) => h.speaker === 'candidate'))) {
      restart();
      setError('Sie haben noch nichts gesagt. Deshalb gibt es keine Bewertung.');
      return;
    }
    await markTeile(examTeile);
  };

  /** Your turn. In Prüfungsmodus the microphone opens by itself. */
  const listen = async (current) => {
    setYourTurn(true);
    setClockOn(true);
    if (!isExam) {
      playTurnChime();
      return;
    }
    if (recorder.error) return; // no microphone: the text field stays open
    await recorder.start({
      silenceMs: current?.monolog ? TALK_PAUSE_MS : PAUSE_MS[level] || PAUSE_MS.B1,
      onSilence: () => submitRef.current?.(),
      captions: false,
    });
  };

  /** One exam request: 'start', 'candidate' (recording or text) or 'end' (time is up / skipped). */
  const sendEvent = async (event, { recording = null, text = '' } = {}) => {
    const run = runRef.current;
    setAiBusy(true);
    setYourTurn(false);
    setError(null);
    setFailed(null);
    const fields = {
      level,
      teile: examTeile,
      event,
      stepId: step?.id || '',
      stepTurns: step?.turns || 0,
      partnerName,
      elapsed: elapsedRef.current,
      strict: isExam,
      text,
      sheets,
      history: Object.fromEntries(
        Object.entries(historiesRef.current).map(([teil, turns]) => [teil, turns.map(({ speaker, name, text: t }) => ({ speaker, name, text: t }))])
      ),
    };

    let data;
    try {
      let body = fields;
      if (recording) {
        body = new FormData();
        body.append('audio', recording.blob, recording.filename);
        Object.entries(fields).forEach(([k, v]) => body.append(k, typeof v === 'object' ? JSON.stringify(v) : String(v)));
      }
      const res = await api.post('/goethe/speaking/exam-turn', body, {
        headers: { ...(await sessionHeaders()), ...(recording ? { 'Content-Type': 'multipart/form-data' } : {}) },
      });
      data = res.data?.data;
      if (!data) throw new Error(res.data?.error);
    } catch (err) {
      if (run !== runRef.current) return;
      setAiBusy(false);
      setError(errorText(err, 'Die Verbindung zum Server ist abgebrochen. Ihre Antwort ist noch da.'));
      if (err.response?.status === 422) {
        // Twice nothing heard: something is wrong with the microphone, so wait for a tap.
        missesRef.current += 1;
        if (missesRef.current < 2) listen(step);
        else setYourTurn(true);
      } else setFailed({ event, recording, text });
      return;
    }
    if (run !== runRef.current) return;

    missesRef.current = 0;
    if (event === 'candidate') {
      pushTurns(step.teil, [{ id: nextId('cand'), speaker: 'candidate', text: data.studentTranscript, audioUrl: recording?.url || null }]);
    }
    const lines = data.items.filter((it) => it.role);
    lines.forEach((it) => pushTurns(it.teil, [{ id: nextId(it.role), speaker: it.role, name: it.name, text: it.text }]));
    if (lines.length) lastLinesRef.current = lines.slice(-1);
    const next = data.finished ? null : { id: data.stepId, turns: data.stepTurns, teil: data.teil, seconds: data.seconds, monolog: data.monolog };
    if (next?.id !== step?.id || next?.monolog !== step?.monolog) resetClock();
    if (next) setStep(next);
    setTips(data.tips || []);
    setAiBusy(false);

    if (!(await playItems(data.items))) return;
    if (data.finished) await finishExam();
    else {
      setViewTeil(next.teil);
      await listen(next);
    }
  };

  const submitRecording = async () => {
    const rec = await recorder.stop();
    if (rec?.blob?.size) await sendEvent('candidate', { recording: rec });
  };
  useEffect(() => {
    submitRef.current = submitRecording;
  });

  const repeatLastLine = async () => {
    if (recorder.recording) await recorder.stop();
    setYourTurn(false);
    if (await playItems(lastLinesRef.current)) await listen(step);
  };

  const resumeExam = () => {
    getAudioContext();
    setResume(false);
    if (step) listen(step);
    else sendEvent('start');
  };

  // The clock of the current step; it stands still while the server is thinking.
  useEffect(() => {
    if (phase !== 'exam' || !clockOn || aiBusy) return undefined;
    const id = setInterval(() => {
      elapsedRef.current += 1;
      setElapsed(elapsedRef.current);
    }, 1000);
    return () => clearInterval(id);
  }, [phase, clockOn, aiBusy]);

  // Prüfungsmodus: time is up, even in the middle of a sentence.
  const timeUp = isExam && phase === 'exam' && yourTurn && Boolean(step) && elapsed >= step.seconds + GRACE_SECONDS;
  useEffect(() => {
    if (!timeUp) return;
    (async () => {
      const rec = recorder.recording ? await recorder.stop() : null;
      if (rec?.heard && rec.blob.size) await sendEvent('candidate', { recording: rec });
      else await sendEvent('end');
    })();
    // Runs once per time-up; the functions are recreated each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeUp]);

  const beginExam = async () => {
    getAudioContext();
    setPhase('exam');
    setViewTeil(0);
    resetClock();
    if (sprechen.prepMinutes > 0) await playEndChime();
    await sendEvent('start');
  };

  const prepTimer = useCountdown((sprechen?.prepMinutes || 0) * 60, {
    running: phase === 'prep' && (sprechen?.prepMinutes || 0) > 0 && !(isLearn && prepPaused),
    onExpire: beginExam,
    persistKey: keyOf('prepTimer'),
  });

  // Persist the module result once.
  useEffect(() => {
    if (phase !== 'report' || savedRef.current || !sprechen) return;
    if (examTeile.some((t) => !evaluations[t])) return; // a marking failed; it can be repeated
    const summary = summarizeSpeaking(sprechen, evaluations);
    if (!summary) return;
    savedRef.current = true;
    if (mock) {
      mock.onComplete({ points100: summary.points100, passed: summary.passed });
      return;
    }
    saveEvaluation(
      {
        kind: 'goethe-sprechen',
        level,
        scaledPoints100: summary.points100,
        praedikat: summary.passed ? getPraedikat(summary.points100).label : 'Nicht bestanden',
        passed: summary.passed,
        teile: evaluations,
      },
      { kind: 'goethe-sprechen', module: level, question: `Goethe Sprechen ${level}${topic ? ` (${topic})` : ''}` }
    );
  }, [phase, evaluations, examTeile, sprechen, level, topic, saveEvaluation, mock]);

  const requestSheets = async () => {
    const teile = scope === 'all' ? sprechen.teile.map((t) => t.teil) : scope.split(',').map(Number);
    getAudioContext(); // this tap unlocks the sound for the whole exam
    setExamTeile(teile);
    setPhase('sheets');
    setError(null);
    // Ask for the microphone now, not in the middle of the exam.
    navigator.mediaDevices
      ?.getUserMedia({ audio: true })
      .then((stream) => stream.getTracks().forEach((t) => t.stop()))
      .catch(() => {}); // the exam room then offers a text field
    try {
      const res = await api.post('/goethe/speaking/task', { level, teile, topic }, { headers: await sessionHeaders() });
      setSheets(res.data.data);
      setPrepTeil(teile[0]);
      prepTimer.reset((sprechen.prepMinutes || 0) * 60);
      setPhase('prep');
    } catch (err) {
      setError(errorText(err, 'Die Aufgabenblätter konnten nicht erstellt werden. Bitte versuchen Sie es noch einmal.'));
      setPhase('setup');
    }
  };

  function restart() {
    runRef.current += 1;
    stopSpeech();
    historiesRef.current = {};
    savedRef.current = false;
    setHistories({});
    setSheets({});
    setNotes({});
    setEvaluations({});
    setStep(null);
    setSessionId(null);
    setHandedOut(0);
    setTips([]);
    setError(null);
    setYourTurn(false);
    resetClock();
    setPhase('setup');
  }

  if (formatError) {
    return (
      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" /> {formatError}
        </div>
        <button type="button" onClick={retry} className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs whitespace-nowrap">
          Erneut versuchen
        </button>
      </div>
    );
  }
  if (!sprechen) {
    return (
      <FormatLoading />
    );
  }

  const header = (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-200 pb-4">
      <div>
        {!mock && <BackToOverview />}
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-rose-50 text-rose-800 text-xs font-bold border border-rose-200">
          <Users className="w-3.5 h-3.5" /> Goethe-Zertifikat {level} · Sprechen (Paarprüfung)
        </span>
        <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-1">
          {phase === 'prep' ? 'Vorbereitungsraum' : phase === 'report' ? 'Prüfungsbericht' : 'Mündliche Prüfung'}
        </h1>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ExamModeToggle locked={Boolean(mock) || phase !== 'setup'} />
        {phase === 'prep' && sprechen.prepMinutes > 0 && (
          <ExamTimer label="Vorbereitung" secondsLeft={prepTimer.secondsLeft} running={!prepPaused} canPause={isLearn} onToggle={() => setPrepPaused((p) => !p)} />
        )}
        {phase !== 'setup' && phase !== 'sheets' && !mock && (
          <button type="button" onClick={restart} className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm flex items-center gap-1.5">
            <RotateCcw className="w-4 h-4" /> Neu
          </button>
        )}
      </div>
    </div>
  );

  // ─── Setup ───
  const practice = sprechen.practice || sprechen.teile.map((t) => [t.teil]);
  if (phase === 'setup' || phase === 'sheets') {
    return (
      <div className="flex flex-col gap-5">
        {header}
        {!mock && <ExamSetupBar level={level} onLevelChange={onLevelChange} topic={topic} onTopicChange={setTopic} disabled={phase === 'sheets'} />}
        <div className="rounded-3xl border border-slate-200 bg-white shadow-card p-6 grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 mb-3">Ihr Prüfungspartner / Ihre Prüfungspartnerin</h2>
            <div className="grid grid-cols-2 gap-3">
              {PARTNERS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setPartnerName(p.name)}
                  aria-pressed={partnerName === p.name}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${partnerName === p.name ? 'border-rose-500 bg-rose-50' : 'border-slate-200 hover:border-slate-400'}`}
                >
                  <span className="w-10 h-10 rounded-full bg-slate-900 text-white font-extrabold flex items-center justify-center mb-2">{p.name[0]}</span>
                  <span className="block font-extrabold text-slate-900">{p.name}</span>
                  <span className="block text-xs text-slate-500">{p.desc}</span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">Frau Weber leitet die Prüfung, Herr Brandt hört zu und stellt auch Fragen. Ihr Partner macht jede Aufgabe mit, wie in der echten Paarprüfung.</p>
          </div>
          {!mock && <div>
            <h2 className="text-sm font-extrabold text-slate-900 mb-3">Umfang</h2>
            <div className="flex flex-col gap-2">
              {[{ key: 'all', label: `Gesamte Prüfung (${sprechen.teile.length} Teile, ca. ${sprechen.timeMinutes} Min.)` }, ...practice.map((teile) => ({ key: teile.join(','), label: `Nur Teil ${teile.join(' und ')}: ${teile.map((t) => teilOf(t)?.title).join(' · ')}` }))].map((o) => (
                <label key={o.key} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer ${scope === o.key ? 'border-slate-900 bg-slate-50' : 'border-slate-200'}`}>
                  <input type="radio" name="scope" checked={scope === o.key} onChange={() => setScope(o.key)} className="accent-slate-900" />
                  <span className="text-sm font-semibold text-slate-800">{o.label}</span>
                </label>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              {sprechen.prepMinutes > 0
                ? `Vor der Prüfung haben Sie ${sprechen.prepMinutes} Minuten Vorbereitungszeit mit Notizblock.`
                : 'Auf Niveau A2 gibt es keine Vorbereitungszeit. Sie sehen die Karten erst in der Prüfung.'}
            </p>
          </div>}
          <p className="lg:col-span-2 text-sm text-slate-700 border-t border-slate-200 pt-4">
            {isExam
              ? 'Prüfungsmodus: Sie sitzen im Prüfungsraum. Das Mikrofon öffnet sich von selbst, wenn Sie dran sind. Sie sehen keinen Text und keine Hilfen, nur Ihr Aufgabenblatt und die Uhr an der Wand. Setzen Sie Kopfhörer auf.'
              : 'Lernmodus: gleicher Ablauf, aber mit Text zum Mitlesen, Redemitteln und ohne Zeitdruck. Für das echte Prüfungsgefühl wählen Sie oben den Prüfungsmodus.'}
          </p>
        </div>
        {error && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> {error}
          </div>
        )}
        <div className="flex justify-start">
          <button
            type="button"
            onClick={requestSheets}
            disabled={phase === 'sheets'}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-extrabold shadow-md disabled:opacity-60"
          >
            {phase === 'sheets' ? <Loader2 className="w-5 h-5 animate-spin" /> : <Flag className="w-5 h-5" />}
            {phase === 'sheets' ? 'Aufgabenblätter werden erstellt …' : sprechen.prepMinutes > 0 ? 'Aufgabenblätter erhalten' : 'Zur Prüfung anmelden'}
          </button>
        </div>
      </div>
    );
  }

  // ─── Vorbereitungsraum ───
  if (phase === 'prep') {
    const sheet = sheets[prepTeil];
    const waitingRoom = !sprechen.prepMinutes && isExam;
    return (
      <div className="flex flex-col gap-5">
        {header}
        {waitingRoom ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 flex flex-col gap-3 text-slate-800">
            <p className="text-xl font-extrabold text-slate-900">Sie werden jetzt aufgerufen.</p>
            <p className="text-[15px] leading-relaxed max-w-prose">
              Ihre Aufgabenblätter bekommen Sie im Prüfungsraum. Schalten Sie Ihr Handy auf lautlos und setzen Sie Kopfhörer auf. Haben Sie etwas nicht verstanden? Dann fragen Sie: „Wie bitte?“
            </p>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-600">
              {sprechen.prepMinutes > 0
                ? 'Lesen Sie Ihre Aufgabenblätter und machen Sie Notizen. Die Notizen dürfen Sie mit in die Prüfung nehmen. Wenn die Zeit um ist, beginnt die Prüfung.'
                : 'Sehen Sie sich die Aufgaben in Ruhe an. Im Prüfungsmodus sehen Sie sie erst im Prüfungsraum.'}
            </p>
            <TeilTabs
              items={examTeile.map((t) => ({ key: t, label: `Teil ${t}`, title: teilOf(t)?.title }))}
              activeKey={prepTeil}
              onChange={setPrepTeil}
            />
            {sheet && (
              <div className="grid gap-5 lg:grid-cols-[3fr_2fr] items-start">
                <SpeakingTaskSheet
                  sheet={sheet}
                  notes={notes[prepTeil] || {}}
                  onNotesChange={(n) => setNotes((s) => ({ ...s, [prepTeil]: n }))}
                  onChooseTopic={(tp) => setSheets((all) => ({ ...all, [prepTeil]: { ...sheet, question: tp.title, leitpunkte: tp.leitpunkte } }))}
                />
                <BilingualInstructionBanner level={level} module="sprechen" teil={prepTeil} title={sheet.title} instruction={sheet.instruction} />
              </div>
            )}
          </>
        )}
        <div className="flex justify-start">
          <button
            type="button"
            onClick={beginExam}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-md"
          >
            <DoorOpen className="w-5 h-5" /> Prüfungsraum betreten
          </button>
        </div>
      </div>
    );
  }

  // ─── Report ───
  if (phase === 'report' || phase === 'evaluating') {
    return (
      <div className="flex flex-col gap-5">
        {header}
        {phase === 'evaluating' ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 flex flex-col items-center gap-3 text-slate-600">
            <Loader2 className="w-8 h-8 animate-spin text-rose-600" />
            <p className="text-sm font-semibold">Frau Weber und Herr Brandt vergeben die Punkte …</p>
          </div>
        ) : (
          <>
            {examTeile.some((t) => !evaluations[t]) && (
              <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-sm flex flex-wrap items-center justify-between gap-3">
                <span>Ein Teil konnte nicht bewertet werden. {error} Ihre Antworten sind noch da.</span>
                <button type="button" onClick={() => markTeile(examTeile.filter((t) => !evaluations[t]))} className="min-h-11 px-4 rounded-lg bg-rose-700 text-white font-bold">
                  Bewertung wiederholen
                </button>
              </div>
            )}
            <SpeakingReport level={level} sprechen={sprechen} evaluations={evaluations} histories={histories} partnerName={partnerName} />
          </>
        )}
      </div>
    );
  }

  // ─── Exam ───
  const sheet = sheets[viewTeil];
  const teil = teilOf(viewTeil);
  const sheetVisible = sheet && (sprechen.prepMinutes > 0 || !isExam || handedOut >= viewTeil);
  const partnerPresents = step?.id === 'b1_partner' || step?.id === 'b2_partner';

  return (
    <>
      {!isExam && header}
      <ExamRoom
        strict={isExam}
        level={level}
        partnerName={partnerName}
        speaking={speaking}
        busy={aiBusy}
        yourTurn={yourTurn}
        monolog={step?.monolog}
        reading={reading}
        onReadingDone={() => readingDoneRef.current?.()}
        recorder={recorder}
        onSpeak={() => recorder.start()}
        onSubmit={submitRecording}
        onTyped={(text) => sendEvent('candidate', { text })}
        onRepeat={repeatLastLine}
        onSkip={() => sendEvent('end')}
        onQuit={finishExam}
        error={error}
        onRetry={failed ? () => sendEvent(failed.event, failed) : null}
        resume={resume}
        onResume={resumeExam}
        caption={caption}
        heading={teil ? `Teil ${viewTeil}: ${teil.title}` : 'Begrüßung (ohne Punkte)'}
        secondsLeft={clockOn && step ? step.seconds - elapsed : null}
        history={histories[viewTeil] || []}
        tips={tips}
      >
        {!sheetVisible ? null : sheet.slides?.length > 0 ? (
          <div className="flex flex-col gap-3">
            <p className="text-lg font-extrabold text-[#2b2017] leading-snug">{sheet.question}</p>
            <SlideDeck slides={sheet.slides} notes={notes[viewTeil] || {}} />
          </div>
        ) : partnerPresents && viewTeil === 1 ? (
          <div className="rounded-2xl border border-slate-300 bg-[#fffef9] p-5 text-[15px] text-slate-900 leading-relaxed">
            Hören Sie den Vortrag von {partnerName} und stellen Sie danach eine Frage.
          </div>
        ) : (
          <SpeakingTaskSheet sheet={sheet} notes={notes[viewTeil] || {}} readOnly />
        )}
      </ExamRoom>
      {!isExam && teil && <BilingualInstructionBanner level={level} module="sprechen" teil={viewTeil} title={teil.title} instruction={teil.instruction} />}
    </>
  );
}

export default function GoetheSprechenRoom() {
  const { goetheLevel, setGoetheLevel } = useApp();
  const level = ['A2', 'B1', 'B2', 'C1'].includes(goetheLevel) ? goetheLevel : 'B1';
  return (
    <div className="min-h-full px-3 md:px-6 py-6 max-w-7xl mx-auto text-left animate-float-in">
      <SprechenExam key={level} level={level} onLevelChange={setGoetheLevel} />
    </div>
  );
}
