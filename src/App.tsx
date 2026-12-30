import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  RotateCcw,
} from 'lucide-react';
import {
  EXAM_QUESTIONS,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
  getGroupIndexByQuestion,
  getQuestionsByGroup,
} from './data/questions';
import { getSlideMotivation } from './data/motivations';
import { AppView, ExamProgress, OptionKey } from './types/exam';
import { evaluateTryOut, validateExamBank } from './utils/irt';
import {
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { CoverPage } from './components/CoverPage';
import { HeaderMotivation } from './components/HeaderMotivation';
import { FooterMotivation } from './components/FooterMotivation';
import { StimulusViewer } from './components/StimulusViewer';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigation } from './components/QuestionNavigation';
import { ResultPage } from './components/ResultPage';
import { FullscreenControl } from './components/FullscreenControl';
import { ConfirmDialog } from './components/ConfirmDialog';

export default function App() {
  const [progress, setProgress] = useState<ExamProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'exam';
      }
    }
    return 'cover';
  });
  const [expandedDiscussions, setExpandedDiscussions] = useState<Record<number, boolean>>({});
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  // One-time internal integrity check against source PDF specification
  useEffect(() => {
    const check = validateExamBank(STIMULUS_GROUPS, EXAM_QUESTIONS, 20);
    if (!check.valid) {
      console.error('Exam bank validation errors:', check.errors);
    }
  }, []);

  // Persist every progress change to localStorage automatically
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const currentGroup = STIMULUS_GROUPS[progress.currentGroupIndex] ?? STIMULUS_GROUPS[0];
  const groupQuestions = useMemo(
    () => getQuestionsByGroup(currentGroup.id),
    [currentGroup.id]
  );

  const answeredCount = Object.keys(progress.answers).length;
  const unansweredCount = TOTAL_QUESTIONS - answeredCount;

  const irtResult = useMemo(
    () => evaluateTryOut(EXAM_QUESTIONS, progress.answers),
    [progress.answers]
  );

  const motivation = getSlideMotivation(currentGroup.id, progress.activeQuestionNumber);

  const handleStartExam = () => {
    setProgress((prev) => ({
      ...prev,
      startedAt: prev.startedAt ?? new Date().toISOString(),
    }));
    setView('exam');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectAnswer = (questionNumber: number, option: OptionKey) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionNumber]: option,
      },
      activeQuestionNumber: questionNumber,
    }));
  };

  const handleToggleDiscussion = (questionNumber: number) => {
    setExpandedDiscussions((prev) => ({
      ...prev,
      [questionNumber]: !prev[questionNumber],
    }));
  };

  const handleNavigateToGroup = (groupIdx: number, targetQuestionNumber?: number) => {
    const clampedIdx = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, groupIdx));
    const grp = STIMULUS_GROUPS[clampedIdx];
    const qNum = targetQuestionNumber ?? grp.questionNumbers[0];

    setProgress((prev) => ({
      ...prev,
      currentGroupIndex: clampedIdx,
      activeQuestionNumber: qNum,
    }));
    setView('exam');

    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        if (targetQuestionNumber) {
          const el = document.getElementById(`question-${targetQuestionNumber}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    }
  };

  const handleSelectQuestion = (questionNumber: number) => {
    const targetGroupIdx = getGroupIndexByQuestion(questionNumber);
    handleNavigateToGroup(targetGroupIdx, questionNumber);
  };

  const handleReviewFromResult = (questionNumber: number) => {
    setExpandedDiscussions((prev) => ({
      ...prev,
      [questionNumber]: true,
    }));
    handleSelectQuestion(questionNumber);
  };

  const handleConfirmSubmit = () => {
    setProgress((prev) => ({
      ...prev,
      isSubmitted: true,
      submittedAt: new Date().toISOString(),
    }));
    setShowSubmitDialog(false);
    setView('result');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleConfirmReset = () => {
    clearProgress();
    setProgress(createInitialProgress());
    setExpandedDiscussions({});
    setShowResetDialog(false);
    setView('cover');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (view === 'cover') {
    return (
      <>
        <CoverPage
          answeredCount={answeredCount}
          totalQuestions={TOTAL_QUESTIONS}
          isSubmitted={progress.isSubmitted}
          onStart={handleStartExam}
          onViewResult={() => setView('result')}
          onRequestReset={() => setShowResetDialog(true)}
        />
        <ConfirmDialog
          open={showResetDialog}
          tone="danger"
          title="Reset seluruh progres pengerjaan?"
          description="Seluruh jawaban, posisi soal, dan hasil try out yang tersimpan akan dihapus permanen sehingga Anda dapat mengulang dari awal."
          confirmLabel="Ya, Reset Progres"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetDialog(false)}
        />
      </>
    );
  }

  if (view === 'result') {
    return (
      <>
        <ResultPage
          result={irtResult}
          questions={EXAM_QUESTIONS}
          onReviewQuestion={handleReviewFromResult}
          onBackToCover={() => setView('cover')}
          onRequestReset={() => setShowResetDialog(true)}
        />
        <ConfirmDialog
          open={showResetDialog}
          tone="danger"
          title="Reset seluruh progres pengerjaan?"
          description="Seluruh jawaban, posisi soal, dan hasil try out yang tersimpan akan dihapus permanen sehingga Anda dapat mengulang dari awal."
          confirmLabel="Ya, Reset Progres"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetDialog(false)}
        />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB] text-[#0A192F]">
      {/* Compact Exam Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setView('cover')}
              aria-label="Kembali ke halaman cover"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-700 cursor-pointer"
            >
              <Home className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <div className="truncate text-xs font-extrabold tracking-tight text-[#0A192F] sm:text-sm">
                LITERASI DALAM BAHASA INGGRIS
              </div>
              <div className="truncate text-[11px] font-semibold text-blue-700">
                GACOR MISTER JONAS 1 · {answeredCount}/{TOTAL_QUESTIONS} terjawab
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowResetDialog(true)}
              aria-label="Reset progres pengerjaan"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Reset Progres</span>
            </button>

            <FullscreenControl variant="light" />

            <button
              type="button"
              onClick={() => setShowSubmitDialog(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-blue-700 cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Selesai &amp; Kumpulkan</span>
              <span className="sm:hidden">Selesai</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Specific Motivation Header */}
      <HeaderMotivation
        message={motivation.header}
        groupLabel={`Kelompok ${currentGroup.order} dari ${STIMULUS_GROUPS.length} · Soal ${currentGroup.questionNumbers[0]}–${currentGroup.questionNumbers[currentGroup.questionNumbers.length - 1]}`}
      />

      {/* Group Switcher Strip */}
      <div className="border-b border-slate-200 bg-white px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Pilih kelompok stimulus"
          >
            {STIMULUS_GROUPS.map((grp, idx) => {
              const active = idx === progress.currentGroupIndex;
              const grpAnswered = grp.questionNumbers.filter(
                (q) => Boolean(progress.answers[q])
              ).length;
              return (
                <button
                  key={grp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleNavigateToGroup(idx)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? 'border-blue-600 bg-[#0A192F] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  <span>
                    Stimulus {grp.order} (No. {grp.questionNumbers[0]}–
                    {grp.questionNumbers[grp.questionNumbers.length - 1]})
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      active ? 'text-cyan-300' : 'text-slate-500'
                    }`}
                  >
                    {grpAnswered}/{grp.questionNumbers.length}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden text-xs text-slate-500 lg:inline">
            Semua soal pada kelompok stimulus yang sama ditampilkan bersama dalam satu slide.
          </span>
        </div>
      </div>

      {/* Main Split Reading Workspace */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Sticky Stimulus Column (stays visible across all questions in the group!) */}
          <div className="lg:col-span-6 lg:sticky lg:top-[68px] lg:max-h-[calc(100vh-88px)] lg:overflow-y-auto reading-scroll">
            <StimulusViewer group={currentGroup} />
          </div>

          {/* Right Column: All Questions in This Group + Navigation */}
          <div className="space-y-5 lg:col-span-6">
            {groupQuestions.map((question) => (
              <QuestionCard
                key={question.number}
                question={question}
                selectedAnswer={progress.answers[question.number]}
                isActive={progress.activeQuestionNumber === question.number}
                isDiscussionOpen={Boolean(expandedDiscussions[question.number])}
                onFocus={() =>
                  setProgress((prev) =>
                    prev.activeQuestionNumber === question.number
                      ? prev
                      : { ...prev, activeQuestionNumber: question.number }
                  )
                }
                onSelectAnswer={(opt) => handleSelectAnswer(question.number, opt)}
                onToggleDiscussion={() => handleToggleDiscussion(question.number)}
              />
            ))}

            {/* Group Prev / Next / Submit Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <button
                type="button"
                onClick={() => handleNavigateToGroup(progress.currentGroupIndex - 1)}
                disabled={progress.currentGroupIndex === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4" />
                Kelompok Sebelumnya
              </button>

              {progress.currentGroupIndex < STIMULUS_GROUPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => handleNavigateToGroup(progress.currentGroupIndex + 1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-700 cursor-pointer whitespace-nowrap"
                >
                  Kelompok Berikutnya
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitDialog(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Selesai &amp; Lihat Skor IRT
                </button>
              )}
            </div>

            {/* Question Navigation Map */}
            <QuestionNavigation
              groups={STIMULUS_GROUPS}
              currentGroupIndex={progress.currentGroupIndex}
              activeQuestionNumber={progress.activeQuestionNumber}
              answers={progress.answers}
              totalQuestions={TOTAL_QUESTIONS}
              onSelectQuestion={handleSelectQuestion}
            />
          </div>
        </div>
      </main>

      {/* Slide-Specific Motivation Footer */}
      <FooterMotivation message={motivation.footer} />

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        open={showSubmitDialog}
        tone="primary"
        title="Kumpulkan jawaban Try Out?"
        description={
          unansweredCount > 0
            ? `Anda telah menjawab ${answeredCount} dari ${TOTAL_QUESTIONS} soal (${unansweredCount} soal masih kosong). Skor estimasi IRT 200–800 akan langsung dihitung sekarang.`
            : `Seluruh ${TOTAL_QUESTIONS} soal telah terjawab! Klik kumpulkan untuk melihat estimasi skor IRT 200–800 dan analisis kemampuan Anda.`
        }
        confirmLabel="Kumpulkan & Hitung Skor"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowSubmitDialog(false)}
      />

      <ConfirmDialog
        open={showResetDialog}
        tone="danger"
        title="Reset seluruh progres pengerjaan?"
        description="Seluruh jawaban, posisi soal, dan hasil try out yang tersimpan akan dihapus permanen sehingga Anda dapat mengulang dari awal."
        confirmLabel="Ya, Reset Progres"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetDialog(false)}
      />
    </div>
  );
}
