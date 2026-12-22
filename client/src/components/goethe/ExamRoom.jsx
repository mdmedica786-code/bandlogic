import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Ear, Loader2, LogOut, Mic, RotateCcw, Send, SkipForward, Sparkles } from 'lucide-react';
import ExamRoomScene from './ExamRoomScene';
import { formatClock } from './shared/useCountdown';

const EXAMINERS = { examiner: 'Frau Weber', examiner2: 'Herr Brandt' };

/** Full screen, no app around it, and the display stays on during a long talk. */
function useExamScreen(active) {
  useEffect(() => {
    if (!active) return undefined;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = before;
    };
  }, [active]);

  useEffect(() => {
    let lock = null;
    let left = false;
    const request = () =>
      navigator.wakeLock
        ?.request('screen')
        .then((l) => (left ? l.release() : (lock = l)))
        .catch(() => {}); // battery saver may refuse
    const onVisible = () => document.visibilityState === 'visible' && request();
    request();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      left = true;
      document.removeEventListener('visibilitychange', onVisible);
      lock?.release().catch(() => {});
    };
  }, []);
}

function MicLevel({ level }) {
  return (
    <span className="flex items-end gap-0.5 h-5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`w-1 rounded-sm transition-colors ${level >= n ? 'bg-emerald-400' : 'bg-white/20'}`} style={{ height: `${n * 20}%` }} />
      ))}
    </span>
  );
}

/**
 * The exam itself. strict (Prüfungsmodus): only the room, the Aufgabenblatt and
 * the wall clock. Otherwise (Lernmodus): plus transcript, Redemittel, time and skip.
 */
export default function ExamRoom({
  strict,
  level,
  partnerName,
  speaking,
  busy,
  yourTurn,
  monolog,
  reading,
  onReadingDone,
  recorder,
  onSpeak,
  onSubmit,
  onTyped,
  onRepeat,
  onSkip,
  onQuit,
  error,
  onRetry,
  resume,
  onResume,
  caption,
  heading,
  secondsLeft,
  history,
  tips,
  children,
}) {
  const [typed, setTyped] = useState('');
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [typing, setTyping] = useState(false);
  useExamScreen(strict);

  const recording = recorder.recording;
  const showTyping = yourTurn && !recording && (typing || Boolean(recorder.error));
  let status = '\u00a0';
  if (reading) status = `Lesen Sie Ihr Aufgabenblatt. ${reading.left} Sekunden`;
  else if (recording) status = monolog ? 'Sie sprechen. Tippen Sie auf „Fertig“, wenn Sie am Ende sind.' : 'Sie sind dran. Bitte sprechen Sie.';
  else if (yourTurn) status = 'Sie sind dran.';
  else if (speaking) status = `${EXAMINERS[speaking] || partnerName} spricht`;
  else if (busy) status = 'Die Prüfer hören zu.';

  const sendTyped = () => {
    const text = typed.trim();
    if (!text) return;
    setTyped('');
    onTyped(text);
  };

  const ghost = 'inline-flex items-center justify-center gap-2 min-h-11 px-3 rounded-lg text-sm font-semibold text-white/85 hover:bg-white/10 disabled:opacity-35';

  const room = (
    <div
      className={
        strict
          ? 'fixed inset-0 z-[60] bg-[#3b2d20] flex flex-col text-left'
          : 'rounded-2xl overflow-hidden border border-slate-300 bg-[#3b2d20] flex flex-col text-left'
      }
    >
      <div className={strict ? 'flex-1 min-h-0 flex flex-col lg:flex-row' : 'flex flex-col lg:flex-row lg:h-[min(560px,56vh)]'}>
        <div className={`relative overflow-hidden ${strict ? `${children ? 'h-[44%]' : 'flex-1 max-lg:portrait:flex-none max-lg:portrait:h-[44%]'} lg:h-auto lg:flex-[1.8]` : 'h-64 sm:h-80 lg:h-auto lg:flex-[1.8]'}`}>
          <ExamRoomScene level={level} partnerName={partnerName} speaking={speaking || (recording || busy ? 'candidate' : null)} />
          {caption && (
            <p className="absolute inset-x-3 bottom-3 max-h-[70%] overflow-y-auto rounded-lg bg-black/80 text-white text-sm leading-relaxed p-3">{caption}</p>
          )}
        </div>
        {/* the candidate's side of the table; empty on upright phones too, so the picture is never cropped to one person */}
        {!children && strict && <div className="hidden max-lg:portrait:block flex-1 bg-gradient-to-b from-[#b98f5f] to-[#9d7548]" />}
        {children && (
          <div className="flex-1 min-h-0 lg:max-w-[480px] overflow-y-auto p-3 sm:p-5 bg-gradient-to-b from-[#b98f5f] to-[#9d7548]">{children}</div>
        )}
      </div>

      {(error || recorder.error) && (
        <div role="alert" className="flex flex-wrap items-center gap-3 px-4 py-2.5 bg-rose-100 text-rose-900 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="flex-1 min-w-[200px]">{error || recorder.error}</span>
          {onRetry && (
            <button type="button" onClick={onRetry} className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-lg bg-rose-700 text-white font-bold">
              <RotateCcw className="w-4 h-4" /> Erneut senden
            </button>
          )}
        </div>
      )}

      {showTyping && (
        <div className="flex gap-2 px-4 pt-3 bg-[#221a13]">
          <textarea
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            rows={2}
            aria-label="Ihre Antwort auf Deutsch"
            placeholder="Ihre Antwort auf Deutsch"
            className="flex-1 p-3 rounded-lg text-base text-slate-900 bg-white"
          />
          <button type="button" onClick={sendTyped} disabled={!typed.trim()} aria-label="Antwort senden" className="w-12 rounded-lg bg-emerald-600 text-white disabled:opacity-40 flex items-center justify-center">
            <Send className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="bg-[#221a13] text-white px-3 sm:px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {confirmQuit ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">Prüfung jetzt beenden? Bewertet wird nur, was Sie bis hier gesagt haben.</p>
            <span className="flex gap-2">
              <button type="button" onClick={() => setConfirmQuit(false)} className={ghost}>
                Weiter prüfen
              </button>
              <button type="button" onClick={onQuit} className="min-h-11 px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-sm font-bold">
                Beenden
              </button>
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="flex items-center gap-3 min-w-0 flex-1 basis-60">
              {recording ? <MicLevel level={recorder.level} /> : busy ? <Loader2 className="w-5 h-5 animate-spin text-white/60 shrink-0" /> : null}
              <span className="min-w-0">
                <span className="block text-base font-bold leading-snug" aria-live="polite">
                  {status}
                </span>
                {!strict && (
                  <span className="block text-xs text-white/65 tabular-nums">
                    {heading}
                    {secondsLeft != null && ` · ${secondsLeft >= 0 ? `noch ${formatClock(secondsLeft)}` : `${formatClock(-secondsLeft)} über der Zeit`}`}
                  </span>
                )}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {resume && (
                <button type="button" onClick={onResume} className="min-h-11 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-base font-extrabold">
                  Prüfung fortsetzen
                </button>
              )}
              {reading && (
                <button type="button" onClick={onReadingDone} className="min-h-11 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-base font-extrabold">
                  Gelesen
                </button>
              )}
              {recording && (
                <button type="button" onClick={onSubmit} className="min-h-11 px-6 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-base font-extrabold">
                  Fertig
                </button>
              )}
              {yourTurn && !recording && !resume && (
                <button type="button" onClick={onSpeak} className="inline-flex items-center gap-2 min-h-11 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-base font-extrabold">
                  <Mic className="w-5 h-5" /> Sprechen
                </button>
              )}
              {yourTurn && !resume && (
                <button type="button" onClick={onRepeat} className={ghost} title="Letzten Satz noch einmal hören">
                  <Ear className="w-4 h-4" /> Wie bitte?
                </button>
              )}
              {!strict && yourTurn && !recording && (
                <>
                  <button type="button" onClick={() => setTyping((v) => !v)} aria-pressed={typing} className={ghost}>
                    Tippen
                  </button>
                  <button type="button" onClick={onSkip} className={ghost} aria-label="Diesen Abschnitt überspringen">
                    <SkipForward className="w-4 h-4" />
                  </button>
                </>
              )}
              <button type="button" onClick={() => setConfirmQuit(true)} className={ghost} aria-label="Prüfung beenden">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (strict) return createPortal(room, document.body);

  return (
    <div className="flex flex-col gap-4">
      {room}
      {tips.length > 0 && yourTurn && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-bold text-amber-900 flex items-center gap-1.5 mb-2">
            <Sparkles className="w-4 h-4" /> Redemittel für Ihre Antwort
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {tips.map((t) => (
              <li key={t} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-sm text-slate-800">
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
      {(history.length > 0 || recording) && (
        <ol className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 text-[15px] leading-relaxed text-slate-900">
          {history.map((h) => (
            <li key={h.id}>
              <span className={`block text-xs font-bold ${h.speaker === 'candidate' ? 'text-emerald-700' : 'text-slate-500'}`}>
                {h.speaker === 'candidate' ? 'Sie' : h.name}
              </span>
              {h.text}
            </li>
          ))}
          {recording && <li className="text-slate-500 italic">{recorder.liveCaption || 'Ich höre zu …'}</li>}
        </ol>
      )}
    </div>
  );
}
