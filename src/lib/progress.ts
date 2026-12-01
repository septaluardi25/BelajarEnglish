import type { ChapterSummary } from '../../shared/schemas.js';
import type { ChapterQuizProgress } from '../store/progressStore.js';

export type ChapterStatus = 'not_started' | 'in_progress' | 'completed';

export interface OverallProgress {
  passedCount: number;
  totalCount: number;
  percentage: number;
}

export function getCompletedLessonCount(
  chapter: Pick<ChapterSummary, 'lessonIds'>,
  completedLessonIds: readonly string[]
): number {
  const completedSet = new Set(completedLessonIds);
  return chapter.lessonIds.filter((id) => completedSet.has(id)).length;
}

export function getChapterStatus(
  chapter: Pick<ChapterSummary, 'slug' | 'lessonIds'>,
  completedLessonIds: readonly string[],
  quizResults: Readonly<Record<string, ChapterQuizProgress>>
): ChapterStatus {
  const quiz = quizResults[chapter.slug];
  if (quiz?.passed) {
    return 'completed';
  }

  const hasCompletedLesson = chapter.lessonIds.some((id) =>
    completedLessonIds.includes(id)
  );
  if (hasCompletedLesson || (quiz?.attempts ?? 0) > 0) {
    return 'in_progress';
  }

  return 'not_started';
}

export function getOverallProgress(
  chapters: readonly Pick<ChapterSummary, 'slug'>[],
  quizResults: Readonly<Record<string, ChapterQuizProgress>>
): OverallProgress {
  const totalCount = chapters.length;
  if (totalCount === 0) {
    return { passedCount: 0, totalCount: 0, percentage: 0 };
  }

  const passedCount = chapters.filter(
    (chapter) => quizResults[chapter.slug]?.passed === true
  ).length;
  const percentage = Math.round((passedCount / totalCount) * 100);

  return { passedCount, totalCount, percentage };
}

/**
 * Menentukan bab yang disarankan untuk tombol "Lanjut" (Hero & Mobile Bottom Nav):
 * 1. Jika `lastVisitedSlug` valid dan belum lulus -> lanjutkan bab tersebut.
 * 2. Jika belum pernah belajar atau bab terakhir sudah lulus -> bab belum lulus pertama sesuai `order`.
 * 3. Jika semua 11 bab sudah lulus -> kembalikan `null` (arahkan ke `/bab`).
 */
export function getRecommendedChapterSlug(
  chapters: readonly Pick<ChapterSummary, 'slug' | 'order'>[],
  lastVisitedSlug: string | null,
  quizResults: Readonly<Record<string, ChapterQuizProgress>>
): string | null {
  if (chapters.length === 0) {
    return null;
  }

  const ordered = [...chapters].sort((a, b) => a.order - b.order);

  if (
    lastVisitedSlug &&
    ordered.some((chapter) => chapter.slug === lastVisitedSlug) &&
    !quizResults[lastVisitedSlug]?.passed
  ) {
    return lastVisitedSlug;
  }

  const firstUnpassed = ordered.find(
    (chapter) => !quizResults[chapter.slug]?.passed
  );

  return firstUnpassed ? firstUnpassed.slug : null;
}
