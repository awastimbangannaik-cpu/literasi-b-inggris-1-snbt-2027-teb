interface ProgressTrackerProps {
  answeredCount: number;
  totalQuestions: number;
}

export function ProgressTracker({
  answeredCount,
  totalQuestions,
}: ProgressTrackerProps) {
  const percent = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return (
    <div className="flex flex-col gap-1.5" aria-label="Progres pengerjaan">
      <div className="flex items-center justify-between gap-3 text-xs tabular-nums">
        <span className="font-semibold text-[#0A192F]">
          Progres: {answeredCount} / {totalQuestions} terjawab
        </span>
        <span className="font-mono font-semibold text-blue-700">{percent}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
