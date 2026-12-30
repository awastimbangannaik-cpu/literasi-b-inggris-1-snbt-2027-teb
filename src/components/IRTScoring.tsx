import { Info } from 'lucide-react';
import { ExamQuestion, IRTResult } from '../types/exam';
import { buildTestCharacteristicCurve, irt3PLProbability } from '../utils/irt';

interface IRTScoringProps {
  result: IRTResult;
  questions: ExamQuestion[];
}

export function IRTScoring({ result, questions }: IRTScoringProps) {
  const curve = buildTestCharacteristicCurve(questions, 41);
  const width = 620;
  const height = 220;
  const padLeft = 44;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 36;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const xScale = (theta: number) => padLeft + ((theta + 3.2) / 6.4) * plotW;
  const yScale = (expectedPct: number) => padTop + (1 - expectedPct / 100) * plotH;

  const polylinePoints = curve
    .map((pt) => `${xScale(pt.theta).toFixed(1)},${yScale(pt.expectedPercent).toFixed(1)}`)
    .join(' ');

  // Expected percentage at student's estimated theta
  const userExpectedSum = questions.reduce(
    (sum, q) => sum + irt3PLProbability(result.theta, q.irt),
    0
  );
  const userExpectedPct =
    questions.length > 0 ? (userExpectedSum / questions.length) * 100 : 0;

  const markerX = xScale(Math.max(-3.2, Math.min(3.2, result.theta)));
  const markerY = yScale(userExpectedPct);

  return (
    <section
      aria-label="Analisis Model Penilaian IRT"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-base font-bold text-[#0A192F]">
            Kurva Karakteristik Tes (Model IRT 3PL · Simulasi)
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Posisi kemampuan laten (θ) Anda diestimasi menggunakan pendekatan{' '}
            <span className="font-semibold text-slate-800">{result.model}</span> dengan
            pembobotan daya beda (a), tingkat kesulitan (b), dan tebakan semu (c).
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs tabular-nums">
          <div>
            <span className="text-slate-500">Estimasi θ</span>
            <p className="font-mono text-sm font-bold text-blue-700">
              {result.theta >= 0 ? `+${result.theta.toFixed(2)}` : result.theta.toFixed(2)}
            </p>
          </div>
          <div>
            <span className="text-slate-500">Std. Error</span>
            <p className="font-mono text-sm font-bold text-slate-800">
              ±{result.standardError.toFixed(2)}
            </p>
          </div>
          <div>
            <span className="text-slate-500">Skor Bobot</span>
            <p className="font-mono text-sm font-bold text-cyan-700">
              {result.weightedDifficultyScore}%
            </p>
          </div>
        </div>
      </div>

      {/* Clean responsive SVG Test Characteristic Curve */}
      <div className="mt-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full max-w-[680px] mx-auto"
          role="img"
          aria-label={`Kurva karakteristik tes IRT 3PL menunjukkan estimasi kemampuan theta ${result.theta.toFixed(2)}`}
        >
          {/* Horizontal gridlines */}
          {[0, 25, 50, 75, 100].map((pct) => {
            const y = yScale(pct);
            return (
              <g key={pct}>
                <line
                  x1={padLeft}
                  x2={width - padRight}
                  y1={y}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray={pct === 0 ? undefined : '4 4'}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {pct}%
                </text>
              </g>
            );
          })}

          {/* Vertical theta gridlines */}
          {[-3, -2, -1, 0, 1, 2, 3].map((t) => {
            const x = xScale(t);
            return (
              <g key={t}>
                <line
                  x1={x}
                  x2={x}
                  y1={padTop}
                  y2={height - padBottom}
                  stroke="#F1F5F9"
                />
                <text
                  x={x}
                  y={height - padBottom + 16}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {t > 0 ? `+${t}` : t}
                </text>
              </g>
            );
          })}

          <text
            x={padLeft + plotW / 2}
            y={height - 4}
            textAnchor="middle"
            fill="#475569"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
          >
            Kemampuan Laten Peserta (θ)
          </text>

          {/* Curve area fill */}
          <polygon
            points={`${xScale(-3.2).toFixed(1)},${yScale(0).toFixed(1)} ${polylinePoints} ${xScale(3.2).toFixed(1)},${yScale(0).toFixed(1)}`}
            fill="#0284C7"
            fillOpacity="0.1"
          />

          {/* Main 3PL curve */}
          <polyline
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />

          {/* Drop line for current user theta */}
          <line
            x1={markerX}
            x2={markerX}
            y1={markerY}
            y2={yScale(0)}
            stroke="#06B6D4"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* User theta marker */}
          <circle cx={markerX} cy={markerY} r="9" fill="#06B6D4" fillOpacity="0.22" />
          <circle cx={markerX} cy={markerY} r="5" fill="#0284C7" stroke="#ffffff" strokeWidth="2" />
          <text
            x={markerX}
            y={Math.max(14, markerY - 12)}
            textAnchor="middle"
            fill="#0A192F"
            fontSize="10.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
          >
            Skor {result.scaledScore}
          </text>
        </svg>
      </div>

      {/* Explicit simulation disclaimer required by prompt */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs leading-relaxed text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p>
          <span className="font-bold">Catatan Model IRT:</span> Skor 200–800 di atas merupakan{' '}
          <span className="font-semibold">estimasi simulasi IRT</span> berbasis parameter kalibrasi
          butir (a, b, c) yang terdokumentasi secara proporsional untuk latihan SNBT 2027, bukan skor
          resmi BPPP/SNPMB karena parameter kalibrasi resmi soal tidak tersedia di dalam dokumen PDF.
        </p>
      </div>
    </section>
  );
}
