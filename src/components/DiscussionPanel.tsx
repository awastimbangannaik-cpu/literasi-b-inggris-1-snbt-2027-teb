import { useState } from 'react';
import { BookCheck, ChevronDown, ChevronUp, FileText, Zap } from 'lucide-react';
import { ExamQuestion } from '../types/exam';
import { AudioNarrator } from './AudioNarrator';

interface DiscussionPanelProps {
  question: ExamQuestion;
  isExpanded: boolean;
  onToggle: () => void;
}

export function DiscussionPanel({
  question,
  isExpanded,
  onToggle,
}: DiscussionPanelProps) {
  const [activeTab, setActiveTab] = useState<'both' | 'formal' | 'quick'>('both');

  const narrationText = `Pembahasan soal nomor ${question.number}. Kunci jawaban adalah ${question.correctAnswer}. Aspek yang diuji: ${question.discussion.aspect}. Bukti teks: ${question.discussion.evidence}. Pembahasan formal: ${question.discussion.formal}. Cara cepat: ${question.discussion.quickMethod}`;

  return (
    <div className="pt-3 border-t border-slate-100">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`discussion-panel-${question.number}`}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-bold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer sm:text-[13px] ${
          isExpanded
            ? 'border-blue-600 bg-[#0A192F] text-white'
            : 'border-blue-200 bg-blue-50/70 text-blue-800 hover:bg-blue-100/80 hover:border-blue-300'
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <BookCheck className="h-4 w-4 text-cyan-500" />
          <span>{isExpanded ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
        </span>
        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {isExpanded && (
        <div
          id={`discussion-panel-${question.number}`}
          className="mt-3 space-y-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5"
        >
          {/* Key Answer & Tested Aspect */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
              <span className="font-bold text-emerald-700">
                Kunci Jawaban: {question.correctAnswer}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-slate-700">{question.discussion.aspect}</span>
            </div>

            {/* Interactive View Filter */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('both')}
                className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'both'
                    ? 'bg-white text-[#0A192F] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('formal')}
                className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'formal'
                    ? 'bg-white text-[#0A192F] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Formal
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('quick')}
                className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'quick'
                    ? 'bg-white text-[#0A192F] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Cara Cepat
              </button>
            </div>
          </div>

          {/* Bilingual TTS for Discussion */}
          <AudioNarrator
            label={`Audio #${question.number}`}
            text={narrationText}
            languageMode="auto"
            compact
          />

          {/* Evidence Snippet */}
          <div className="rounded-lg border border-cyan-200 bg-cyan-50/70 px-4 py-3 text-xs leading-relaxed text-slate-800 sm:text-[13px]">
            <div className="mb-1 flex items-center gap-1.5 font-bold text-cyan-900">
              <FileText className="h-3.5 w-3.5 text-cyan-700" />
              <span>Bukti pada Stimulus</span>
            </div>
            <p className="font-serif">{question.discussion.evidence}</p>
          </div>

          {/* Formal & Quick Method Panels */}
          <div className="grid grid-cols-1 gap-3.5">
            {(activeTab === 'both' || activeTab === 'formal') && (
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h4 className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-blue-800 uppercase">
                  <FileText className="h-3.5 w-3.5" />
                  1. Pembahasan Formal
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {question.discussion.formal}
                </p>
              </div>
            )}

            {(activeTab === 'both' || activeTab === 'quick') && (
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4">
                <h4 className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-amber-800 uppercase">
                  <Zap className="h-3.5 w-3.5" />
                  2. Pembahasan Cara Cepat
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-800">
                  {question.discussion.quickMethod}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
