import {
  ArrowLeft,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { ExamQuestion, IRTResult } from '../types/exam';
import { FooterMotivation } from './FooterMotivation';
import { FullscreenControl } from './FullscreenControl';
import { HeaderMotivation } from './HeaderMotivation';
import { IRTScoring } from './IRTScoring';
import { MOTIVATION_BY_VIEW } from '../data/motivations';

interface ResultPageProps {
  result: IRTResult;
  questions: ExamQuestion[];
  onReviewQuestion: (questionNumber: number) => void;
  onBackToCover: () => void;
  onRequestReset: () => void;
}

export function ResultPage({
  result,
  questions,
  onReviewQuestion,
  onBackToCover,
  onRequestReset,
}: ResultPageProps) {
  const motivation = MOTIVATION_BY_VIEW.result;
  const scoreRatio = Math.max(0, Math.min(100, ((result.scaledScore - 200) / 600) * 100));

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB] text-[#0A192F]">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <h1 className="truncate text-sm font-extrabold tracking-tight text-[#0A192F] sm:text-base">
              HASIL SIMULASI · LITERASI DALAM BAHASA INGGRIS
            </h1>
            <p className="text-xs font-medium text-blue-700">GACOR MISTER JONAS 1</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToCover}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Cover</span>
            </button>
            <FullscreenControl variant="light" />
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Progres</span>
            </button>
          </div>
        </div>
      </header>

      <HeaderMotivation message={motivation.header} groupLabel="Hasil & Analisis IRT" />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Hero Score Card */}
        <section className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#061124] via-[#0B2244] to-[#0A192F] p-6 text-white shadow-lg sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                <Award className="h-4 w-4" />
                <span>Estimasi Skor IRT SNBT 2027</span>
              </div>

              <div className="mt-3 flex items-baseline gap-3 tabular-nums">
                <span className="font-mono text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
                  {result.scaledScore}
                </span>
                <span className="text-sm font-medium text-slate-300">/ 800</span>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex justify-between text-[11px] font-mono text-slate-300 tabular-nums">
                  <span>200</span>
                  <span>500</span>
                  <span>800</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-400 transition-[width] duration-500"
                    style={{ width: `${scoreRatio}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 lg:border-l lg:border-white/15 lg:pl-8">
              <div>
                <p className="text-xs font-semibold text-cyan-300">Predikat Kemampuan</p>
                <h2 className="mt-1 text-2xl font-bold text-white">{result.levelLabel}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{result.levelSummary}</p>
              </div>

              {/* 4 Key Metrics */}
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4 tabular-nums">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Benar
                  </div>
                  <p className="mt-1 font-mono text-2xl font-bold text-white">
                    {result.correctCount}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-rose-300">
                    <XCircle className="h-3.5 w-3.5" />
                    Salah
                  </div>
                  <p className="mt-1 font-mono text-2xl font-bold text-white">
                    {result.wrongCount}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-amber-300">
                    <HelpCircle className="h-3.5 w-3.5" />
                    Kosong
                  </div>
                  <p className="mt-1 font-mono text-2xl font-bold text-white">
                    {result.unansweredCount}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-cyan-300">
                    <Target className="h-3.5 w-3.5" />
                    Akurasi
                  </div>
                  <p className="mt-1 font-mono text-2xl font-bold text-white">
                    {result.accuracyPercent}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IRT Curve Panel */}
        <IRTScoring result={result} questions={questions} />

        {/* Strengths & Weaknesses + Category Breakdown */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
                Kekuatan Literasi Anda
              </h2>
              {result.strengths.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {result.strengths.map((cat) => (
                    <li key={cat} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  Belum ada kategori yang mencapai akurasi ≥ 75%. Terus latih pemahaman bukti teks
                  dan kosakata konteks bersama pembahasan di tiap soal.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="flex items-center gap-2 text-sm font-bold text-rose-800">
                <Target className="h-4 w-4 text-rose-600" />
                Prioritas Penguatan
              </h2>
              {result.weaknesses.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {result.weaknesses.map((cat) => (
                    <li key={cat} className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-emerald-700">
                  Luar biasa! Tidak ada kategori yang berada di bawah akurasi 60%. Pertahankan
                  ketelitian dan ritme membacamu!
                </p>
              )}
            </div>
          </section>

          <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h2 className="text-base font-bold text-[#0A192F]">
              Analisis Penguasaan per Kategori Literasi
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Diurutkan dari kategori yang paling membutuhkan latihan lanjutan.
            </p>

            <div className="mt-4 space-y-3.5">
              {result.categoryBreakdown.map((cat) => {
                const barColor =
                  cat.status === 'Kuat'
                    ? 'bg-emerald-500'
                    : cat.status === 'Cukup'
                      ? 'bg-blue-500'
                      : 'bg-rose-500';
                const labelColor =
                  cat.status === 'Kuat'
                    ? 'text-emerald-700'
                    : cat.status === 'Cukup'
                      ? 'text-blue-700'
                      : 'text-rose-700';

                return (
                  <div key={cat.category} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="font-semibold text-[#0A192F]">{cat.category}</span>
                      <div className="flex items-center gap-2.5 tabular-nums text-xs">
                        <span className="text-slate-600">
                          {cat.correct}/{cat.total} benar
                        </span>
                        <span className={`font-bold ${labelColor}`}>
                          {cat.accuracy}% · {cat.status}
                        </span>
                      </div>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-[width] duration-300 ${barColor}`}
                        style={{ width: `${cat.accuracy}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Item-by-Item Review Grid */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-base font-bold text-[#0A192F]">
                Tinjauan Jawaban per Soal (Klik untuk Buka Pembahasan)
              </h2>
              <p className="text-xs text-slate-600">
                Setiap nomor akan langsung membawa Anda ke kelompok stimulus yang sesuai.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 tabular-nums">
            {result.evaluations.map((ev) => {
              const cardStyle = ev.isUnanswered
                ? 'border-amber-200 bg-amber-50/70 text-amber-900 hover:border-amber-400'
                : ev.isCorrect
                  ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900 hover:border-emerald-400'
                  : 'border-rose-200 bg-rose-50/80 text-rose-900 hover:border-rose-400';

              return (
                <button
                  key={ev.questionNumber}
                  type="button"
                  onClick={() => onReviewQuestion(ev.questionNumber)}
                  className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${cardStyle}`}
                >
                  <span className="font-mono text-sm font-bold">#{ev.questionNumber}</span>
                  <span className="mt-0.5 text-[11px] font-semibold">
                    {ev.isUnanswered ? 'Kosong' : ev.isCorrect ? '✓ Benar' : '✕ Salah'}
                  </span>
                  <span className="mt-0.5 text-[10px] opacity-80">
                    {ev.selected ?? '-'} / {ev.correct}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <FooterMotivation message={motivation.footer} />
    </div>
  );
}
