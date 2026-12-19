import { BrandLogo, BrandWordmark } from '../common/BrandLogo';
import {
  Loader2, ArrowRight, BookOpen, Mic, PenTool, Headphones,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import LanguagePicker from '../common/LanguagePicker';
import { useTranslation } from 'react-i18next';

// three.js is ~600 KB — lazy-load so the hero text paints instantly and the
// 3D scene fades in when ready. If the chunk fails (offline, old device),
// the CSS gradient fallback below simply stays.
const NO_SCENE = { default: () => null };
const Scene3D = lazy(() => import('./Scene3D').then((m) => m || NO_SCENE, () => NO_SCENE));

// Only where there is room beside the hero text, and never for reduced motion.
function canShowScene() {
  if (!window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

// ---------- motion presets ----------
const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SKILLS = [
  { icon: Mic, accent: 'from-violet-500 to-purple-700', glow: 'hover:shadow-[0_24px_48px_-18px_rgba(139,92,246,0.35)]',
    title: 'Speaking', blurb: 'Talk to an AI examiner.' },
  { icon: Headphones, accent: 'from-amber-500 to-orange-700', glow: 'hover:shadow-[0_24px_48px_-18px_rgba(245,158,11,0.35)]',
    title: 'Listening', blurb: 'One section or a full test.' },
  { icon: BookOpen, accent: 'from-emerald-500 to-teal-700', glow: 'hover:shadow-[0_24px_48px_-18px_rgba(16,185,129,0.35)]',
    title: 'Reading', blurb: 'New texts, timed.' },
  { icon: PenTool, accent: 'from-sky-500 to-blue-700', glow: 'hover:shadow-[0_24px_48px_-18px_rgba(14,165,233,0.35)]',
    title: 'Writing', blurb: 'Your mistakes corrected.' },
];

export default function LandingPage({ onSignInClick }) {
  const { t } = useTranslation();
  const { signInAnonymously } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [showScene] = useState(canShowScene);

  const handleGuestLogin = async () => {
    try {
      setLoading(true);
      setError('');
      await signInAnonymously();
    } catch {
      setLoading(false);
      setError('Failed to start guest session. Please try again.');
    }
  };

  return (
    <div className="min-h-[100dvh] app-canvas flex flex-col font-sans relative">
      {/* ===== Fixed background layer: 3D scene (or gradient fallback) ===== */}
      <div className="fixed inset-0 z-0" aria-hidden="true">
        {/* CSS fallback blobs — always present, sit under the canvas */}
        <div className="absolute -top-32 -right-24 w-[36rem] h-[36rem] rounded-full bg-gradient-to-br from-violet-400/25 to-purple-600/15 blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-[30rem] h-[30rem] rounded-full bg-gradient-to-br from-sky-400/20 to-blue-600/10 blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 w-[26rem] h-[26rem] rounded-full bg-gradient-to-br from-emerald-400/15 to-teal-600/10 blur-3xl" />
        {showScene && (
          <Suspense fallback={null}>
            <motion.div
              className="absolute inset-0 hidden lg:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
            >
              <Scene3D />
            </motion.div>
          </Suspense>
        )}
      </div>

      {/* ===== Foreground UI ===== */}
      {/* Floating frosted navigation */}
      <div className="sticky top-0 z-40 px-4 pt-3">
        <nav className="glass-panel backdrop-blur-xl bg-white/60 rounded-2xl w-full px-4 sm:px-6 py-3 flex justify-between items-center max-w-7xl mx-auto">
          <BrandLogo size={36} className="sm:hidden" />
          <BrandWordmark height={32} className="hidden sm:block" />
          <div className="flex items-center gap-4">
            <LanguagePicker />
            <button
              onClick={onSignInClick}
              className="whitespace-nowrap text-sm font-bold text-white px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-violet-500 shadow-glow-sm hover:shadow-glow ring-1 ring-white/20 ring-inset transition-all active:scale-[0.97]"
            >
              {t('landing.signIn')}
            </button>
          </div>
        </nav>
      </div>

      <main className="relative z-10 flex-1 flex flex-col items-center px-4 py-12 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">

        {/* ===== Hero ===== */}
        <motion.div
          className="text-center max-w-3xl mx-auto min-h-[62vh] flex flex-col items-center justify-center"
          initial="hidden"
          animate="show"
        >
          <motion.h1 variants={rise} custom={1}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            {t('landing.title')}
          </motion.h1>

          <motion.p variants={rise} custom={2}
            className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t('landing.subtitle')}
          </motion.p>

          <motion.div variants={rise} custom={3}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
            <button
              onClick={onSignInClick}
              className="group w-full sm:w-auto px-8 py-3.5 text-white rounded-xl font-bold
                         bg-gradient-to-r from-brand-600 to-violet-500 shadow-glow-sm hover:shadow-glow
                         ring-1 ring-white/20 ring-inset focus:ring-2 focus:ring-offset-2 focus:ring-brand-500
                         transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Start Practicing Free
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={handleGuestLogin}
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3.5 bg-white/50 backdrop-blur-xl text-slate-700 border border-white/60 rounded-xl font-semibold shadow-card hover:bg-white/70 focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : t('landing.tryAsGuest')}
            </button>
          </motion.div>

          {error && <p className="mt-4 text-sm text-rose-600 font-medium">{error}</p>}

          <motion.div variants={rise} custom={4} className="mt-16 text-slate-400">
            <ChevronDown className="w-6 h-6 mx-auto animate-bounce" />
          </motion.div>
        </motion.div>

        {/* ===== Feature grid (scroll reveal) ===== */}
        <h2 className="mt-16 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">All four skills</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {SKILLS.map((f, i) => (
            <motion.div
              key={f.title}
              variants={rise}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              className={`group relative overflow-hidden p-6 rounded-[22px] border border-white/60 bg-white/55 backdrop-blur-xl shadow-card transition-all duration-300 hover:-translate-y-1 ${f.glow}`}
            >
              <div aria-hidden="true"
                className={`pointer-events-none absolute -top-10 -left-10 w-32 h-32 rounded-full bg-gradient-to-br ${f.accent} opacity-[0.07] blur-2xl`} />
              <div className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${f.accent} flex items-center justify-center mb-4 shadow-lg ring-1 ring-white/40 ring-inset transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}>
                <f.icon className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
              <h3 className="relative text-lg font-bold tracking-tight text-slate-900">{f.title}</h3>
              <p className="relative mt-2 text-slate-600 text-sm leading-relaxed">{f.blurb}</p>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 w-full py-8 text-center text-slate-500 text-sm">
        <nav aria-label="Site" className="flex flex-wrap justify-center gap-x-5 mb-3 font-semibold [&>a]:py-3 sm:[&>a]:py-1">
          <a href="/blog/" className="hover:text-slate-900">Exam guides</a>
          <a href="/blog/ielts-speaking-test-guide.html" className="hover:text-slate-900">IELTS Speaking</a>
          <a href="/blog/goethe-zertifikat-practice-test.html" className="hover:text-slate-900">Goethe-Zertifikat</a>
          <a href="/books/wort-fuer-wort-goethe-a2.html" className="hover:text-slate-900">Free Goethe A2 book</a>
          <a href="/books/speak-with-confidence-multilevel-cefr-speaking.html" className="hover:text-slate-900">Free CEFR speaking book</a>
          <a href="/books/wort-fuer-wort-wortschatz-a1-c1.html" className="hover:text-slate-900">Free German vocabulary book</a>
          <a href="/pronounce/german" className="hover:text-slate-900">German pronunciation</a>
          <a href="/pronounce/english" className="hover:text-slate-900">English pronunciation</a>
          <a href="/pronounce/spanish" className="hover:text-slate-900">Spanish pronunciation</a>
          <a href="/about.html" className="hover:text-slate-900">About</a>
          <a href="/contact.html" className="hover:text-slate-900">Contact</a>
          <a href="/privacy.html" className="hover:text-slate-900">Privacy</a>
          <a href="/terms.html" className="hover:text-slate-900">Terms</a>
        </nav>
        <p className="text-slate-400">© {new Date().getFullYear()} BandLogic. All rights reserved.</p>
      </footer>
    </div>
  );
}
