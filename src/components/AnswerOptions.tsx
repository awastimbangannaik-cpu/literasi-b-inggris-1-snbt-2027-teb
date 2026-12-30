import { Check, X } from 'lucide-react';
import { AnswerOption, OptionKey } from '../types/exam';

interface AnswerOptionsProps {
  questionNumber: number;
  options: AnswerOption[];
  selectedAnswer: OptionKey | undefined;
  correctAnswer: OptionKey;
  showFeedback: boolean;
  onSelect: (option: OptionKey) => void;
}

export function AnswerOptions({
  questionNumber,
  options,
  selectedAnswer,
  correctAnswer,
  showFeedback,
  onSelect,
}: AnswerOptionsProps) {
  return (
    <div
      className="space-y-2.5"
      role="radiogroup"
      aria-label={`Pilihan jawaban untuk soal nomor ${questionNumber}`}
    >
      {options.map((opt) => {
        const isSelected = selectedAnswer === opt.key;
        const isCorrect = opt.key === correctAnswer;

        let containerClass =
          'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
        let badgeClass = 'border-slate-300 bg-slate-50 text-slate-700';
        let statusText: string | null = null;

        if (showFeedback) {
          if (isCorrect) {
            containerClass = 'border-emerald-500 bg-emerald-50/80 text-emerald-950';
            badgeClass = 'border-emerald-600 bg-emerald-600 text-white';
            statusText = isSelected ? 'Jawaban Anda · Benar' : 'Kunci Jawaban';
          } else if (isSelected && !isCorrect) {
            containerClass = 'border-rose-400 bg-rose-50/80 text-rose-950';
            badgeClass = 'border-rose-600 bg-rose-600 text-white';
            statusText = 'Jawaban Anda · Salah';
          } else {
            containerClass = 'border-slate-200 bg-slate-50/60 text-slate-500';
            badgeClass = 'border-slate-200 bg-white text-slate-400';
          }
        } else if (isSelected) {
          containerClass =
            'border-blue-600 bg-gradient-to-r from-blue-50 to-cyan-50/70 text-[#0A192F] shadow-xs';
          badgeClass = 'border-blue-600 bg-blue-600 text-white';
          statusText = 'Dipilih';
        }

        return (
          <button
            key={opt.key}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(opt.key)}
            className={`group flex w-full items-start gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer ${containerClass}`}
          >
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors tabular-nums ${badgeClass}`}
            >
              {opt.key}
            </span>

            <div className="min-w-0 flex-1">
              <span className="block text-[15px] leading-snug">{opt.text}</span>
              {statusText && (
                <span
                  className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold ${
                    showFeedback
                      ? isCorrect
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                      : 'text-blue-700'
                  }`}
                >
                  {showFeedback ? (
                    isCorrect ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <X className="h-3 w-3" />
                    )
                  ) : (
                    <Check className="h-3 w-3" />
                  )}
                  {statusText}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
