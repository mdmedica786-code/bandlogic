import { BrandLogo, BrandWordmark } from '../common/BrandLogo';
import {
  Loader2, ArrowRight, BookOpen, Mic, PenTool, Headphones,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { lazy, Suspense, useState } from 'react';
import LanguagePicker from '../common/LanguagePicker';
import SiteLinks from '../common/SiteLinks';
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
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    // Without a graphics card, drawing the shapes on the processor freezes the page for seconds.
    return !!gl && !/swiftshader|llvmpipe|software|basic render/i.test(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '');
  } catch {
    return false;
  }
}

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

const GUIDES = [
  ['/blog/ielts-exam-guide.html', 'The IELTS test explained', 'The four papers, timing, band scores and an 8-week plan.'],
  ['/blog/ielts-writing-task-2-guide.html', 'IELTS Writing Task 2', 'Five question types and one structure that works for all.'],
  ['/blog/true-false-not-given-ielts.html', 'True, False, Not Given', 'A three-step method and practice with answers.'],
  ['/blog/goethe-b2-exam.html', 'The Goethe B2 exam', 'Every Teil, timing, points and the pass mark.'],
  ['/blog/goethe-b1-lesen-hoeren.html', 'Goethe B1 Lesen and Hören', 'A strategy for every Teil.'],
  ['/blog/german-pronunciation-guide.html', 'German pronunciation', '70 words you can hear in real videos.'],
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
      <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* CSS fallback blobs — always present, sit under the canvas */}
        <div className="absolute -top-32 -right-24 w-[36rem] h-[36rem] rounded-full bg-gradient-to-br from-violet-400/25 to-purple-600/15 blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-[30rem] h-[30rem] rounded-full bg-gradient-to-br from-sky-400/20 to-blue-600/10 blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 w-[26rem] h-[26rem] rounded-full bg-gradient-to-br from-emerald-400/15 to-teal-600/10 blur-3xl" />
        {showScene && (
          <Suspense fallback={null}>
            <div className="absolute inset-0 hidden lg:block">
              <Scene3D />
            </div>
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
            <div className="hidden md:flex items-center gap-5 text-sm font-semibold text-slate-600">
              <a href="/blog/" className="hover:text-slate-900">Guides</a>
              <a href="/about.html" className="hover:text-slate-900">About</a>
              <a href="/contact.html" className="hover:text-slate-900">Contact</a>
            </div>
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
        {/* Same markup as the start page in index.html, so nothing moves when the app takes over. */}
        <div className="text-center max-w-3xl mx-auto min-h-[62vh] flex flex-col items-center justify-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            {t('landing.title')}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t('landing.subtitle')}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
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
          </div>

          {error && <p className="mt-4 text-sm text-rose-600 font-medium">{error}</p>}

          <div className="mt-16 text-slate-400">
            <ChevronDown className="w-6 h-6 mx-auto animate-bounce" />
          </div>
        </div>

        {/* ===== Feature grid (scroll reveal) ===== */}
        <h2 className="mt-16 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">All four skills</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {SKILLS.map((f) => (
            <div
              key={f.title}
              className={`group relative overflow-hidden p-6 rounded-[22px] border border-white/60 bg-white/55 backdrop-blur-xl shadow-card transition-all duration-300 hover:-translate-y-1 ${f.glow}`}
            >
              <div aria-hidden="true"
                className={`pointer-events-none absolute -top-10 -left-10 w-32 h-32 rounded-full bg-gradient-to-br ${f.accent} opacity-[0.07] blur-2xl`} />
              <div className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${f.accent} flex items-center justify-center mb-4 shadow-lg ring-1 ring-white/40 ring-inset transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}>
                <f.icon className="w-6 h-6 text-white drop-shadow-sm" />
              </div>
              <h3 className="relative text-lg font-bold tracking-tight text-slate-900">{f.title}</h3>
              <p className="relative mt-2 text-slate-600 text-sm leading-relaxed">{f.blurb}</p>
            </div>
          ))}
        </div>

        {/* ===== Free guides ===== */}
        <h2 className="mt-20 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Free exam guides</h2>
        <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
          {GUIDES.map(([href, title, blurb]) => (
            <li key={href}>
              <a href={href} className="block h-full p-5 rounded-2xl border border-white/60 bg-white/55 shadow-card hover:bg-white/80 transition-colors">
                <span className="font-bold text-slate-900">{title}</span>
                <span className="block mt-1 text-sm text-slate-600 leading-relaxed">{blurb}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-slate-600 text-center">
          <a href="/blog/" className="font-semibold text-brand-700 hover:underline">All guides</a> · Questions?{' '}
          <a href="/contact.html" className="font-semibold text-brand-700 hover:underline">Contact us</a>
        </p>
      </main>

      <SiteLinks />
    </div>
  );
}
