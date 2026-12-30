import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import {
  SpeechLanguage,
  SpeechSegment,
  detectTextLanguage,
  segmentMixedLanguageText,
  selectBestVoice,
} from '../utils/tts';

interface AudioNarratorProps {
  /** Label describing what will be read (e.g. "Stimulus 1", "Soal #3", "Pembahasan #3") */
  label: string;
  /** Raw text to narrate */
  text: string;
  /** Mode for language routing: auto detects mixed EN/ID */
  languageMode?: 'en-US' | 'en-GB' | 'id-ID' | 'auto';
  /** Compact layout for inline placement inside question/discussion cards */
  compact?: boolean;
}

type PlaybackState = 'idle' | 'playing' | 'paused';

export function AudioNarrator({
  label,
  text,
  languageMode = 'auto',
  compact = false,
}: AudioNarratorProps) {
  const [supported, setSupported] = useState(true);
  const [playback, setPlayback] = useState<PlaybackState>('idle');
  const [englishAccent, setEnglishAccent] = useState<'en-US' | 'en-GB'>('en-US');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [activeSegIndex, setActiveSegIndex] = useState(0);

  const segmentsRef = useRef<SpeechSegment[]>([]);
  const cancelledRef = useRef(false);
  const instanceIdRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) {
        setVoices(list);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      cancelledRef.current = true;
      window.speechSynthesis.cancel();
    };
  }, []);

  const stopSpeech = useCallback(() => {
    cancelledRef.current = true;
    instanceIdRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayback('idle');
    setActiveSegIndex(0);
  }, []);

  // Stop speech when target text changes
  useEffect(() => {
    stopSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const buildSegments = useCallback((): SpeechSegment[] => {
    if (languageMode === 'en-US' || languageMode === 'en-GB') {
      return [{ text: text.trim(), lang: 'en-US' }];
    }
    if (languageMode === 'id-ID') {
      return [{ text: text.trim(), lang: 'id-ID' }];
    }
    const baseDetected = detectTextLanguage(text);
    const segs = segmentMixedLanguageText(text, englishAccent);
    if (segs.length === 0 && text.trim()) {
      return [{ text: text.trim(), lang: baseDetected }];
    }
    return segs;
  }, [languageMode, text, englishAccent]);

  const speakSegmentAt = useCallback(
    (index: number, runId: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      if (cancelledRef.current || instanceIdRef.current !== runId) return;

      const segments = segmentsRef.current;
      if (index >= segments.length) {
        setPlayback('idle');
        setActiveSegIndex(0);
        return;
      }

      setActiveSegIndex(index);
      const seg = segments[index];
      const utterance = new SpeechSynthesisUtterance(seg.text);

      const targetLocale: SpeechLanguage =
        seg.lang === 'id-ID' ? 'id-ID' : englishAccent;
      utterance.lang = targetLocale;
      utterance.rate = targetLocale === 'id-ID' ? 1.0 : 0.96;
      utterance.pitch = 1.0;

      const availableVoices = voices.length > 0 ? voices : window.speechSynthesis.getVoices();
      const chosenVoice = selectBestVoice(availableVoices, targetLocale);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }

      utterance.onend = () => {
        if (!cancelledRef.current && instanceIdRef.current === runId) {
          speakSegmentAt(index + 1, runId);
        }
      };

      utterance.onerror = () => {
        if (!cancelledRef.current && instanceIdRef.current === runId) {
          setPlayback('idle');
          setActiveSegIndex(0);
        }
      };

      window.speechSynthesis.speak(utterance);
    },
    [englishAccent, voices]
  );

  const handlePlay = () => {
    if (!supported || !text.trim()) return;
    window.speechSynthesis.cancel();
    cancelledRef.current = false;
    const runId = instanceIdRef.current + 1;
    instanceIdRef.current = runId;
    segmentsRef.current = buildSegments();
    setPlayback('playing');
    speakSegmentAt(0, runId);
  };

  const handlePause = () => {
    if (!supported || playback !== 'playing') return;
    window.speechSynthesis.pause();
    setPlayback('paused');
  };

  const handleResume = () => {
    if (!supported || playback !== 'paused') return;
    window.speechSynthesis.resume();
    setPlayback('playing');
  };

  const handleReplay = () => {
    stopSpeech();
    window.setTimeout(() => {
      handlePlay();
    }, 60);
  };

  if (!supported) {
    return (
      <div className="text-xs text-slate-500">
        Narator suara (Web Speech API) tidak tersedia di browser ini.
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-x-2 gap-y-1.5 rounded-lg border border-slate-200 bg-slate-50/90 ${
        compact ? 'px-2.5 py-2' : 'px-3.5 py-2.5'
      }`}
      aria-label={`Kontrol narator suara untuk ${label}`}
    >
      <div className="flex items-center gap-1.5 pr-1 text-[11px] font-semibold text-slate-700 whitespace-nowrap">
        <Volume2 className="h-3.5 w-3.5 text-blue-600 shrink-0" />
        <span className="truncate max-w-[130px]">{label}</span>
      </div>

      {/* Play / Pause / Resume / Stop / Replay Controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        {playback === 'idle' && (
          <button
            type="button"
            onClick={handlePlay}
            className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer whitespace-nowrap"
          >
            <Play className="h-3 w-3" />
            PUTAR SUARA
          </button>
        )}

        {playback === 'playing' && (
          <button
            type="button"
            onClick={handlePause}
            className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer whitespace-nowrap"
          >
            <Pause className="h-3 w-3" />
            JEDA
          </button>
        )}

        {playback === 'paused' && (
          <button
            type="button"
            onClick={handleResume}
            className="inline-flex items-center gap-1 rounded-md bg-cyan-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer whitespace-nowrap"
          >
            <Play className="h-3 w-3" />
            LANJUTKAN
          </button>
        )}

        <button
          type="button"
          onClick={stopSpeech}
          disabled={playback === 'idle'}
          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
        >
          <Square className="h-3 w-3" />
          HENTIKAN
        </button>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-3 w-3" />
          ULANGI
        </button>
      </div>

      {/* Accent selector for English narration */}
      {languageMode !== 'id-ID' && (
        <select
          aria-label={`Aksen suara bahasa Inggris untuk ${label}`}
          value={englishAccent}
          onChange={(e) => {
            stopSpeech();
            setEnglishAccent(e.target.value as 'en-US' | 'en-GB');
          }}
          className="ml-auto rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
        >
          <option value="en-US">EN-US</option>
          <option value="en-GB">EN-GB</option>
        </select>
      )}

      {playback !== 'idle' && segmentsRef.current.length > 1 && (
        <span className="text-[11px] font-medium text-blue-700 tabular-nums">
          Segmen {activeSegIndex + 1}/{segmentsRef.current.length}
        </span>
      )}
    </div>
  );
}
