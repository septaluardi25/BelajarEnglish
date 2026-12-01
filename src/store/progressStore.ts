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

const FORBIDDEN_SLUGS = new Set(['__proto__', 'constructor', 'prototype']);
const VALID_SLUG_PATTERN = /^[a-z0-9-]+$/;
const VALID_LESSON_ID_PATTERN = /^[a-z0-9-]+-m\d+$/;

function isSafeSlug(slug: string): boolean {
  return !FORBIDDEN_SLUGS.has(slug) && VALID_SLUG_PATTERN.test(slug);
}

function isSafeLessonId(lessonId: string): boolean {
  return VALID_LESSON_ID_PATTERN.test(lessonId);
}

const MAX_COMPLETED_LESSONS = 200;
const MAX_QUIZ_RESULTS = 100;

function sanitizePersistedProgress(persisted: unknown): ProgressData {
  if (!isRecord(persisted)) {
    return { ...INITIAL_PROGRESS_DATA };
  }

  const completedLessonIds = Array.isArray(persisted.completedLessonIds)
    ? Array.from(
        new Set(
          persisted.completedLessonIds.filter(
            (id): id is string => typeof id === 'string' && isSafeLessonId(id)
          )
        )
      ).slice(0, MAX_COMPLETED_LESSONS)
    : [];

  const quizResults: Record<string, ChapterQuizProgress> = {};
  if (isRecord(persisted.quizResults)) {
    let acceptedCount = 0;
    for (const [slug, entry] of Object.entries(persisted.quizResults)) {
      if (acceptedCount >= MAX_QUIZ_RESULTS) {
        break;
      }
      if (
        isSafeSlug(slug) &&
        isRecord(entry) &&
        typeof entry.bestScore === 'number' &&
        Number.isFinite(entry.bestScore) &&
        typeof entry.totalQuestions === 'number' &&
        Number.isFinite(entry.totalQuestions) &&
        entry.totalQuestions > 0 &&
        typeof entry.bestPercentage === 'number' &&
        Number.isFinite(entry.bestPercentage) &&
        typeof entry.passed === 'boolean' &&
        typeof entry.attempts === 'number' &&
        Number.isFinite(entry.attempts) &&
        typeof entry.lastAttemptAt === 'string'
      ) {
        const safeTotal = Math.max(1, Math.round(entry.totalQuestions));
        const safeBestScore = Math.max(
          0,
          Math.min(Math.round(entry.bestScore), safeTotal)
        );
        const safeBestPercentage = Math.max(
          0,
          Math.min(100, Math.round(entry.bestPercentage))
        );
        const safeAttempts = Math.max(0, Math.round(entry.attempts));

        quizResults[slug] = {
          bestScore: safeBestScore,
          totalQuestions: safeTotal,
          bestPercentage: safeBestPercentage,
          passed: entry.passed,
          attempts: safeAttempts,
          lastAttemptAt: entry.lastAttemptAt,
        };
        acceptedCount += 1;
      }
    }
  }

  const speechRate: SpeechRate =
    persisted.speechRate === 0.75 || persisted.speechRate === 1
      ? persisted.speechRate
      : 1;

  const lastVisitedSlug =
    typeof persisted.lastVisitedSlug === 'string' &&
    isSafeSlug(persisted.lastVisitedSlug)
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
          if (
            !isSafeLessonId(lessonId) ||
            state.completedLessonIds.includes(lessonId)
          ) {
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
          if (!isSafeSlug(slug)) {
            return state;
          }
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

      setLastVisitedSlug: (slug: string) =>
        set((state) => (isSafeSlug(slug) ? { lastVisitedSlug: slug } : state)),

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
      merge: (persistedState: unknown, currentState: ProgressState): ProgressState => ({
        ...currentState,
        ...sanitizePersistedProgress(persistedState),
      }),
    }
  )
);
