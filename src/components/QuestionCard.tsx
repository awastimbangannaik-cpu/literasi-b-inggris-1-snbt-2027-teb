import { ExamQuestion, OptionKey } from '../types/exam';
import { AnswerOptions } from './AnswerOptions';
import { AudioNarrator } from './AudioNarrator';
import { DiscussionPanel } from './DiscussionPanel';

interface QuestionCardProps {
  question: ExamQuestion;
  selectedAnswer: OptionKey | undefined;
  isActive: boolean;
  isDiscussionOpen: boolean;
  onFocus: () => void;
  onSelectAnswer: (option: OptionKey) => void;
  onToggleDiscussion: () => void;
}

function renderPromptWithItalic(prompt: string, italicWord?: string) {
  if (!italicWord) {
    return prompt;
  }
  const needle = `“${italicWord}”`;
  if (!prompt.includes(needle)) {
    return prompt;
  }
  const [before, after] = prompt.split(needle);
  return (
    <>
      {before}
      “<em className="italic font-semibold">{italicWord}</em>”
      {after}
    </>
  );
}

export function QuestionCard({
  question,
  selectedAnswer,
  isActive,
  isDiscussionOpen,
  onFocus,
  onSelectAnswer,
  onToggleDiscussion,
}: QuestionCardProps) {
  const isAnswered = Boolean(selectedAnswer);
  const questionNarration = `Question ${question.number}. ${question.prompt} ${question.options
    .map((o) => `Option ${o.key}: ${o.text}.`)
    .join(' ')}`;

  return (
    <article
      id={`question-${question.number}`}
      onClick={onFocus}
      aria-label={`Soal nomor ${question.number}`}
      className={`rounded-2xl border bg-white p-4 transition-shadow sm:p-5 ${
        isActive
          ? 'border-blue-400 shadow-[0_8px_28px_-14px_rgba(37,99,235,0.28)]'
          : 'border-slate-200 shadow-xs'
      }`}
    >
      {/* Clean unboxed question metadata line */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="font-mono text-sm font-bold text-[#0A192F] tabular-nums">
            Soal {question.number}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>{question.category}</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="font-medium text-slate-700">{question.difficultyLabel}</span>
        </div>

        <span
          className={`text-[11px] font-semibold ${
            isAnswered ? 'text-emerald-700' : 'text-slate-500'
          }`}
        >
          {isAnswered ? `✓ Terjawab (${selectedAnswer})` : 'Belum dijawab'}
        </span>
      </div>

      {/* Mechanical glowing gradient wave energy outline around the question text box */}
      <div
        className={`question-energy-box mb-4 ${
          isAnswered ? 'question-energy-box--answered' : ''
        }`}
      >
        <div className="question-energy-box-inner px-4 py-4 sm:px-5">
          <p className="text-[15.5px] font-semibold leading-relaxed text-[#0A192F] sm:text-base">
            {renderPromptWithItalic(question.prompt, question.italicWordInPrompt)}
          </p>
        </div>
      </div>

      {/* Audio Narrator for Question + Options */}
      <div className="mb-4">
        <AudioNarrator
          label={`Soal #${question.number}`}
          text={questionNarration}
          languageMode="en-US"
          compact
        />
      </div>

      {/* Answer Options */}
      <AnswerOptions
        questionNumber={question.number}
        options={question.options}
        selectedAnswer={selectedAnswer}
        correctAnswer={question.correctAnswer}
        showFeedback={isDiscussionOpen}
        onSelect={onSelectAnswer}
      />

      {/* Toggleable Discussion Panel (hidden by default) */}
      <div className="mt-4">
        <DiscussionPanel
          question={question}
          isExpanded={isDiscussionOpen}
          onToggle={onToggleDiscussion}
        />
      </div>
    </article>
  );
}
