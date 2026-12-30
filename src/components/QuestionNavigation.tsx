import { OptionKey, StimulusGroup } from '../types/exam';
import { ProgressTracker } from './ProgressTracker';

interface QuestionNavigationProps {
  groups: StimulusGroup[];
  currentGroupIndex: number;
  activeQuestionNumber: number;
  answers: Record<number, OptionKey>;
  totalQuestions: number;
  onSelectQuestion: (questionNumber: number) => void;
}

export function QuestionNavigation({
  groups,
  currentGroupIndex,
  activeQuestionNumber,
  answers,
  totalQuestions,
  onSelectQuestion,
}: QuestionNavigationProps) {
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = totalQuestions - answeredCount;

  return (
    <nav
      aria-label="Navigasi nomor soal"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
    >
      <ProgressTracker answeredCount={answeredCount} totalQuestions={totalQuestions} />

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 tabular-nums">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" aria-hidden="true" />
          Terjawab ({answeredCount})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-slate-300 bg-slate-50" aria-hidden="true" />
          Belum ({unansweredCount})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm ring-2 ring-cyan-500 bg-white" aria-hidden="true" />
          Aktif
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {groups.map((group, gIdx) => {
          const isCurrentGroup = gIdx === currentGroupIndex;
          return (
            <div key={group.id}>
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span
                  className={`font-semibold ${
                    isCurrentGroup ? 'text-blue-700' : 'text-slate-600'
                  }`}
                >
                  Kelompok {group.order} (No. {group.questionNumbers[0]}–
                  {group.questionNumbers[group.questionNumbers.length - 1]})
                </span>
                {isCurrentGroup && (
                  <span className="font-medium text-cyan-700">Sedang dibuka</span>
                )}
              </div>
              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">
                {group.questionNumbers.map((num) => {
                  const answered = Boolean(answers[num]);
                  const isActive = num === activeQuestionNumber;

                  let btnClass =
                    'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:bg-blue-50';
                  if (answered) {
                    btnClass =
                      'border-blue-600 bg-blue-600 text-white hover:bg-blue-700';
                  }

                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => onSelectQuestion(num)}
                      aria-current={isActive ? 'step' : undefined}
                      aria-label={`Soal ${num}${answered ? ', sudah dijawab' : ', belum dijawab'}`}
                      className={`flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-all cursor-pointer tabular-nums ${btnClass} ${
                        isActive ? 'ring-2 ring-cyan-500 ring-offset-1' : ''
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
