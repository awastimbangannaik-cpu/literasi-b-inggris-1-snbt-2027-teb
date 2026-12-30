import { ArrowRight, BookOpen, Clock, RotateCcw, Sparkles } from 'lucide-react';
import { FullscreenControl } from './FullscreenControl';

interface CoverPageProps {
  answeredCount: number;
  totalQuestions: number;
  isSubmitted: boolean;
  onStart: () => void;
  onViewResult: () => void;
  onRequestReset: () => void;
}

export function CoverPage({
  answeredCount,
  totalQuestions,
  isSubmitted,
  onStart,
  onViewResult,
  onRequestReset,
}: CoverPageProps) {
  const hasProgress = answeredCount > 0;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#061124] text-white">
      {/* Subtle architectural grid & ambient radial light */}
      <div className="pointer-events-none absolute inset-0 cover-grid-bg opacity-80" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[560px] w-[560px] rounded-full cover-glow-orb"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full cover-glow-orb opacity-75"
        aria-hidden="true"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/35 bg-blue-600/20 text-cyan-300">
            <BookOpen className="h-4.5 w-4.5" />
          </div>
          <span className="truncate text-sm font-semibold tracking-wide text-slate-100 whitespace-nowrap">
            MISTER JONAS ACADEMY
          </span>
        </div>

        <FullscreenControl variant="dark" />
      </header>

      {/* Main Hero Split */}
      <main className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 pt-6 pb-16 sm:px-8 lg:min-h-[calc(100vh-140px)] lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pt-4 lg:pb-12">
        {/* Left: Editorial Headline & Primary CTA */}
        <section className="lg:col-span-7 space-y-6">
          <p className="text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
            LATIHAN DAN SIMULASI TRY OUT SNBT 2027
          </p>

          <div className="space-y-3">
            <h1
              className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
              style={{ textWrap: 'balance' }}
            >
              LITERASI DALAM BAHASA INGGRIS
            </h1>
            <p className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 sm:text-3xl">
              GACOR MISTER JONAS 1
            </p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
            Platform simulasi intensif dengan naskah dan stimulus utuh sesuai dokumen soal asli,
            dilengkapi pembahasan formal dan cara cepat, narator suara dwibahasa Inggris–Indonesia,
            serta estimasi skor model IRT pada rentang 200–800.
          </p>

          {/* Quiet Unboxed Key Specs */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/10 py-4 text-sm text-slate-200 tabular-nums">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-cyan-400" />
              20 Soal Asli · 3 Kelompok Stimulus
            </span>
            <span className="text-slate-500 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-cyan-400" />
              Standar Waktu 20 Menit
            </span>
            <span className="text-slate-500 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              Estimasi IRT 200–800
            </span>
          </div>

          {/* Primary Action Area */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onStart}
              className="group cover-cta-shimmer inline-flex items-center gap-3 rounded-xl px-8 py-4 text-sm font-bold tracking-wider text-white shadow-[0_12px_36px_-10px_rgba(6,182,212,0.55)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061124] cursor-pointer whitespace-nowrap"
            >
              <span>{hasProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
              <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            {isSubmitted && (
              <button
                type="button"
                onClick={onViewResult}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-white/5 px-6 py-4 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 cursor-pointer whitespace-nowrap"
              >
                Lihat Hasil Try Out
              </button>
            )}

            {hasProgress && (
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Progres
              </button>
            )}
          </div>

          {/* Instructor & Saved Progress Line */}
          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <div>
              Pengajar:{' '}
              <span className="font-semibold text-white tracking-wide">MISTER JONAS</span>
            </div>
            {hasProgress && (
              <div className="tabular-nums text-cyan-300">
                Progres tersimpan: {answeredCount}/{totalQuestions} soal terjawab
              </div>
            )}
          </div>
        </section>

        {/* Right: Bespoke Futuristic Academic Digital Book & Literacy Neural Visual */}
        <section className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-[440px]">
            {/* Outer architectural frame */}
            <div className="relative rounded-2xl border border-cyan-400/25 bg-[#0A192F]/85 p-6 shadow-[0_24px_80px_-24px_rgba(37,99,235,0.45)] backdrop-blur-sm floating-visual">
              <svg
                viewBox="0 0 380 340"
                className="w-full h-auto"
                role="img"
                aria-label="Ilustrasi digital buku literasi bahasa Inggris dan jejaring kecerdasan akademik"
              >
                <defs>
                  <linearGradient id="coverBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                  <linearGradient id="pageGradLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="pageGradRight" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0E7490" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
                  </linearGradient>
                  <radialGradient id="coreGlow" cx="50%" cy="45%" r="50%">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0A192F" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Ambient halo */}
                <circle cx="190" cy="140" r="130" fill="url(#coreGlow)" />

                {/* Fine coordinate rings */}
                <circle
                  cx="190"
                  cy="145"
                  r="118"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.16"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="190"
                  cy="145"
                  r="86"
                  fill="none"
                  stroke="#2563EB"
                  strokeOpacity="0.24"
                />

                {/* Neural constellation nodes representing AI & analytical reading */}
                <g stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2">
                  <line x1="88" y1="78" x2="146" y2="54" />
                  <line x1="146" y1="54" x2="232" y2="50" />
                  <line x1="232" y1="50" x2="294" y2="82" />
                  <line x1="146" y1="54" x2="190" y2="112" />
                  <line x1="232" y1="50" x2="190" y2="112" />
                  <line x1="88" y1="78" x2="128" y2="126" />
                  <line x1="294" y1="82" x2="252" y2="126" />
                  <line x1="128" y1="126" x2="190" y2="112" />
                  <line x1="252" y1="126" x2="190" y2="112" />
                </g>

                <g>
                  <circle cx="88" cy="78" r="4.5" fill="#22D3EE" />
                  <circle cx="146" cy="54" r="5" fill="#3B82F6" />
                  <circle cx="232" cy="50" r="5" fill="#38BDF8" />
                  <circle cx="294" cy="82" r="4.5" fill="#06B6D4" />
                  <circle cx="128" cy="126" r="3.5" fill="#7DD3FC" />
                  <circle cx="252" cy="126" r="3.5" fill="#7DD3FC" />
                  <circle cx="190" cy="112" r="7" fill="#22D3EE" />
                  <circle cx="190" cy="112" r="12" fill="none" stroke="#22D3EE" strokeOpacity="0.45" />
                </g>

                {/* Stylized Open Digital Book */}
                <g transform="translate(0, 14)">
                  {/* Book spine shadow */}
                  <ellipse cx="190" cy="272" rx="134" ry="18" fill="#020617" opacity="0.6" />

                  {/* Left Page */}
                  <path
                    d="M190 156 C145 140, 86 142, 48 164 L48 258 C86 238, 145 236, 190 256 Z"
                    fill="url(#pageGradLeft)"
                    stroke="url(#coverBlueGrad)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Right Page */}
                  <path
                    d="M190 156 C235 140, 294 142, 332 164 L332 258 C294 238, 235 236, 190 256 Z"
                    fill="url(#pageGradRight)"
                    stroke="url(#coverBlueGrad)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Spine center line */}
                  <line x1="190" y1="156" x2="190" y2="262" stroke="#38BDF8" strokeWidth="2" />

                  {/* Stylized text lines on Left Page */}
                  <g stroke="#93C5FD" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round">
                    <line x1="74" y1="184" x2="162" y2="174" />
                    <line x1="74" y1="201" x2="166" y2="192" />
                    <line x1="74" y1="218" x2="148" y2="210" />
                    <line x1="74" y1="235" x2="158" y2="227" />
                  </g>

                  {/* Stylized text lines & bar chart on Right Page */}
                  <g stroke="#67E8F9" strokeOpacity="0.7" strokeWidth="2.4" strokeLinecap="round">
                    <line x1="214" y1="174" x2="306" y2="184" />
                    <line x1="214" y1="192" x2="294" y2="201" />
                  </g>
                  <g fill="url(#coverBlueGrad)" opacity="0.88">
                    <rect x="220" y="218" width="14" height="18" rx="3" />
                    <rect x="242" y="210" width="14" height="26" rx="3" />
                    <rect x="264" y="202" width="14" height="34" rx="3" />
                    <rect x="286" y="196" width="14" height="40" rx="3" />
                  </g>
                </g>

                {/* Typography emblem floating gently above */}
                <text
                  x="190"
                  y="90"
                  textAnchor="middle"
                  fill="#E0F2FE"
                  stroke="#0A192F"
                  strokeWidth="8"
                  strokeLinejoin="round"
                  style={{ paintOrder: 'stroke' }}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="3.5"
                >
                  SNBT · 2027
                </text>
              </svg>

              {/* Clean bottom metadata inside frame */}
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300 tabular-nums">
                <span className="font-medium text-cyan-300">A · B · C · D · E</span>
                <span>Text Analysis · Inference · IRT</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Cover Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:px-8 lg:px-10">
          <span>LITERASI DALAM BAHASA INGGRIS GACOR MISTER JONAS 1</span>
          <span>Pengajar: Mister Jonas · Progres tersimpan otomatis di perangkat Anda</span>
        </div>
      </footer>
    </div>
  );
}
