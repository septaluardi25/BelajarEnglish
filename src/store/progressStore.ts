import { create } from 'zustand';
import {
  createJSONStorage,
  persist,
  type StateStorage,
} from 'zustand/middleware';

export type SpeechRate = 0.75 | 1;

export interface ChapterQuizProgress {
  bestScore: number;
  totalQuestions: number;
  bestPercentage: number;
  passed: boolean;
  attempts: number;
  lastAttemptAt: string;
}

export interface ProgressData {
  completedLessonIds: string[];
  quizResults: Record<string, ChapterQuizProgress>;
  speechRate: SpeechRate;
  lastVisitedSlug: string | null;
}

export interface ProgressState extends ProgressData {
  markLessonComplete: (lessonId: string) => void;
  recordQuizResult: (
    slug: string,
    score: number,
    totalQuestions: number
  ) => void;
  setSpeechRate: (rate: SpeechRate) => void;
  setLastVisitedSlug: (slug: string) => void;
  resetProgress: () => void;
}

const INITIAL_PROGRESS_DATA: ProgressData = {
  completedLessonIds: [],
  quizResults: {},
  speechRate: 1,
  lastVisitedSlug: null,
};

const memoryFallback = new Map<string, string>();

const safeLocalStorage: StateStorage = {
  getItem: (name: string): string | null => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(name);
      }
    } catch {
      // Fallback ke memori bila localStorage diblokir (mis. private browsing)
    }
    return memoryFallback.get(name) ?? null;
  },
  setItem: (name: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(name, value);
        return;
      }
    } catch {
      // Abaikan error kuota/permission dan simpan di memori sementara
    }
    memoryFallback.set(name, value);
  },
  removeItem: (name: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(name);
      }
    } catch {
      // Abaikan error storage
    }
    memoryFallback.delete(name);
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizePersistedProgress(persisted: unknown): ProgressData {
  if (!isRecord(persisted)) {
    return { ...INITIAL_PROGRESS_DATA };
  }

  const completedLessonIds = Array.isArray(persisted.completedLessonIds)
    ? Array.from(
        new Set(
          persisted.completedLessonIds.filter(
            (id): id is string => typeof id === 'string' && id.length > 0
          )
        )
      )
    : [];

  const quizResults: Record<string, ChapterQuizProgress> = {};
  if (isRecord(persisted.quizResults)) {
    for (const [slug, entry] of Object.entries(persisted.quizResults)) {
      if (
        isRecord(entry) &&
        typeof entry.bestScore === 'number' &&
        typeof entry.totalQuestions === 'number' &&
        typeof entry.bestPercentage === 'number' &&
        typeof entry.passed === 'boolean' &&
        typeof entry.attempts === 'number' &&
        typeof entry.lastAttemptAt === 'string'
      ) {
        quizResults[slug] = {
          bestScore: entry.bestScore,
          totalQuestions: entry.totalQuestions,
          bestPercentage: entry.bestPercentage,
          passed: entry.passed,
          attempts: entry.attempts,
          lastAttemptAt: entry.lastAttemptAt,
        };
      }
    }
  }

  const speechRate: SpeechRate =
    persisted.speechRate === 0.75 || persisted.speechRate === 1
      ? persisted.speechRate
      : 1;

  const lastVisitedSlug =
    typeof persisted.lastVisitedSlug === 'string' &&
    persisted.lastVisitedSlug.length > 0
      ? persisted.lastVisitedSlug
      : null;

  return {
    completedLessonIds,
    quizResults,
    speechRate,
    lastVisitedSlug,
  };
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      ...INITIAL_PROGRESS_DATA,

      markLessonComplete: (lessonId: string) =>
        set((state) => {
          if (!lessonId || state.completedLessonIds.includes(lessonId)) {
            return state;
          }
          return {
            completedLessonIds: [...state.completedLessonIds, lessonId],
          };
        }),

      recordQuizResult: (
        slug: string,
        score: number,
        totalQuestions: number
      ) =>
        set((state) => {
          const safeTotal = totalQuestions > 0 ? totalQuestions : 10;
          const clampedScore = Math.max(0, Math.min(score, safeTotal));
          const newPercentage = Math.round((clampedScore / safeTotal) * 100);
          const prev = state.quizResults[slug];

          const nextEntry: ChapterQuizProgress = {
            bestScore: prev
              ? Math.max(prev.bestScore, clampedScore)
              : clampedScore,
            totalQuestions: safeTotal,
            bestPercentage: prev
              ? Math.max(prev.bestPercentage, newPercentage)
              : newPercentage,
            passed: (prev?.passed ?? false) || newPercentage >= 70,
            attempts: (prev?.attempts ?? 0) + 1,
            lastAttemptAt: new Date().toISOString(),
          };

          return {
            quizResults: {
              ...state.quizResults,
              [slug]: nextEntry,
            },
          };
        }),

      setSpeechRate: (rate: SpeechRate) => set({ speechRate: rate }),

      setLastVisitedSlug: (slug: string) => set({ lastVisitedSlug: slug }),

      resetProgress: () => set({ ...INITIAL_PROGRESS_DATA }),
    }),
    {
      name: 'dasarenglish-progress-v1',
      version: 1,
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state): ProgressData => ({
        completedLessonIds: state.completedLessonIds,
        quizResults: state.quizResults,
        speechRate: state.speechRate,
        lastVisitedSlug: state.lastVisitedSlug,
      }),
      migrate: (persistedState: unknown, _version: number): ProgressData =>
        sanitizePersistedProgress(persistedState),
    }
  )
);
