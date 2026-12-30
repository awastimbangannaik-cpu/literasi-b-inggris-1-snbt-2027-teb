import { useState } from 'react';
import { BookOpen, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { StimulusGroup } from '../types/exam';
import { AudioNarrator } from './AudioNarrator';

interface StimulusViewerProps {
  group: StimulusGroup;
}

export function StimulusViewer({ group }: StimulusViewerProps) {
  const [zoomPercent, setZoomPercent] = useState(100);
  const [imageError, setImageError] = useState(false);

  const forumSpeechText = group.forumPosts
    ? group.forumPosts.map((p) => `${p.author}, ${p.date}. ${p.content}`).join(' ')
    : '';

  const stimulusSpeechText =
    group.type === 'forum-table'
      ? forumSpeechText
      : group.narrationSummary || '';

  return (
    <section
      aria-label={group.title}
      className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
    >
      {/* Clean Stimulus Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>{group.title}</span>
          </div>
          <p className="mt-0.5 text-xs text-slate-600">
            {group.subtitle} <span aria-hidden="true">·</span> {group.sourcePages}
          </p>
        </div>

        {/* Zoom controls for PDF stimulus images */}
        {group.type === 'pdf-image' && (
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.max(80, z - 20))}
              aria-label="Perkecil gambar stimulus"
              className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-blue-700 cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[44px] text-center text-[11px] font-semibold text-slate-700 tabular-nums">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.min(180, z + 20))}
              aria-label="Perbesar gambar stimulus"
              className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-blue-700 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            {zoomPercent !== 100 && (
              <button
                type="button"
                onClick={() => setZoomPercent(100)}
                aria-label="Kembalikan ukuran awal"
                className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-blue-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Stimulus Audio Narrator */}
      {stimulusSpeechText && (
        <div className="border-b border-slate-100 px-5 py-3">
          <AudioNarrator
            label={
              group.type === 'forum-table'
                ? 'Bacakan Stimulus 1'
                : `Ringkasan Audio Stimulus ${group.order}`
            }
            text={stimulusSpeechText}
            languageMode="en-US"
            compact
          />
          {group.type === 'pdf-image' && (
            <p className="mt-1.5 text-[11px] text-slate-500">
              Naskah asli ditampilkan utuh dari halaman PDF untuk akurasi 100%. Audio membacakan ringkasan isi bacaan dalam bahasa Inggris.
            </p>
          )}
        </div>
      )}

      {/* Stimulus Body */}
      <div className="p-4 sm:p-5">
        {group.type === 'forum-table' && group.forumPosts && (
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-left text-[15px] leading-relaxed">
              <thead>
                <tr className="border-b border-slate-200 bg-[#0A192F] text-white">
                  <th className="w-[34%] px-4 py-3 text-xs font-semibold tracking-wide sm:w-[28%]">
                    Pengirim &amp; Tanggal
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold tracking-wide">
                    Pesan Diskusi (Teks Asli PDF)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-serif">
                {group.forumPosts.map((post, idx) => (
                  <tr
                    key={`${post.author}-${post.date}`}
                    className={idx === 0 ? 'bg-blue-50/60' : 'bg-white hover:bg-slate-50/70'}
                  >
                    <td className="align-top px-4 py-3.5 font-sans text-xs sm:text-[13px] whitespace-nowrap">
                      <div className="font-bold text-[#0A192F]">{post.author}</div>
                      <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                        {post.date}
                      </div>
                      {idx === 0 && (
                        <div className="mt-1 text-[11px] font-semibold text-blue-700">
                          Pertanyaan Pembuka
                        </div>
                      )}
                    </td>
                    <td
                      className={`align-top px-4 py-3.5 text-[#111827] ${
                        idx === 0 ? 'font-semibold' : ''
                      }`}
                    >
                      {post.content}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {group.type === 'pdf-image' && group.imageSrc && (
          <div className="overflow-auto rounded-xl border border-slate-200 bg-white">
            {imageError ? (
              <div className="flex flex-col items-center justify-center p-10 text-center text-slate-600">
                <BookOpen className="h-8 w-8 text-blue-500 mb-2" />
                <p className="text-sm font-semibold">Gambar stimulus asli tidak dapat dimuat.</p>
                <p className="mt-1 text-xs text-slate-500 max-w-md">{group.imageAlt}</p>
              </div>
            ) : (
              <div
                className="transition-[width] duration-200 mx-auto"
                style={{ width: `${zoomPercent}%`, minWidth: zoomPercent > 100 ? `${zoomPercent}%` : '100%' }}
              >
                <img
                  src={group.imageSrc}
                  alt={group.imageAlt || group.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="block h-auto w-full select-none"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
