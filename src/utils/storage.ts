import { ExamProgress } from '../types/exam';

export const STORAGE_KEY = 'snbt_2027_ldbi_gacor_mister_jonas_1_v1';

export function createInitialProgress(): ExamProgress {
  const now = new Date().toISOString();
  return {
    answers: {},
    currentGroupIndex: 0,
    activeQuestionNumber: 1,
    isSubmitted: false,
    submittedAt: null,
    startedAt: null,
    lastUpdatedAt: now,
  };
}

function isBrowserStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function loadProgress(): ExamProgress {
  if (!isBrowserStorageAvailable()) {
    return createInitialProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialProgress();
    }
    const parsed = JSON.parse(raw) as Partial<ExamProgress>;
    const validAnswers: ExamProgress['answers'] = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      const allowed = new Set(['A', 'B', 'C', 'D', 'E']);
      for (const [k, v] of Object.entries(parsed.answers)) {
        const num = Number(k);
        if (Number.isInteger(num) && num >= 1 && num <= 20 && typeof v === 'string' && allowed.has(v)) {
          validAnswers[num] = v as ExamProgress['answers'][number];
        }
      }
    }
    const groupIdx =
      typeof parsed.currentGroupIndex === 'number' &&
      parsed.currentGroupIndex >= 0 &&
      parsed.currentGroupIndex <= 2
        ? parsed.currentGroupIndex
        : 0;
    const activeQ =
      typeof parsed.activeQuestionNumber === 'number' &&
      parsed.activeQuestionNumber >= 1 &&
      parsed.activeQuestionNumber <= 20
        ? parsed.activeQuestionNumber
        : 1;

    return {
      answers: validAnswers,
      currentGroupIndex: groupIdx,
      activeQuestionNumber: activeQ,
      isSubmitted: Boolean(parsed.isSubmitted),
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
      startedAt: typeof parsed.startedAt === 'string' ? parsed.startedAt : null,
      lastUpdatedAt: typeof parsed.lastUpdatedAt === 'string' ? parsed.lastUpdatedAt : new Date().toISOString(),
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: ExamProgress): void {
  if (!isBrowserStorageAvailable()) {
    return;
  }
  try {
    const payload: ExamProgress = {
      ...progress,
      lastUpdatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota or restricted storage environments gracefully
  }
}

export function clearProgress(): void {
  if (!isBrowserStorageAvailable()) {
    return;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}
