import type {
  ChapterNavigation,
  ChapterSummary,
  ServerChapter,
} from '../../../shared/schemas.js';
import { bab01AlphabetGreetings } from './bab-01-alphabet-greetings.js';
import { bab02Numbers } from './bab-02-numbers.js';
import { bab03Pronouns } from './bab-03-pronouns.js';
import { bab04ToBe } from './bab-04-to-be.js';
import { bab05Articles } from './bab-05-articles.js';
import { bab06SingularPlural } from './bab-06-singular-plural.js';
import { bab07Demonstratives } from './bab-07-demonstratives.js';
import { bab08SimplePresent } from './bab-08-simple-present.js';
import { bab09PresentContinuous } from './bab-09-present-continuous.js';
import { bab10SimplePast } from './bab-10-simple-past.js';
import { bab11SimpleFuture } from './bab-11-simple-future.js';
import { bab12Prepositions } from './bab-12-prepositions.js';
import { bab13WhQuestions } from './bab-13-wh-questions.js';
import { bab14ThereIsAre } from './bab-14-there-is-are.js';
import { bab15BasicModals } from './bab-15-basic-modals.js';
import { bab16TimeDates } from './bab-16-time-dates.js';
import { bab17AdjectivesComparatives } from './bab-17-adjectives-comparatives.js';
import { bab18PresentPerfect } from './bab-18-present-perfect.js';
import { bab19PossessiveImperatives } from './bab-19-possessive-imperatives.js';
import { bab20Conjunctions } from './bab-20-conjunctions.js';
import { bab21DailyExpressions } from './bab-21-daily-expressions.js';

export const ALL_CHAPTERS: readonly ServerChapter[] = [
  // Fase 1: Fondasi Dasar (01 - 04)
  bab01AlphabetGreetings,
  bab02Numbers,
  bab16TimeDates,
  bab03Pronouns,
  // Fase 2: Kalimat Dasar, Kata Benda & Kepemilikan (05 - 11)
  bab04ToBe,
  bab05Articles,
  bab06SingularPlural,
  bab19PossessiveImperatives,
  bab07Demonstratives,
  bab14ThereIsAre,
  bab12Prepositions,
  // Fase 3: 5 Tenses Inti & Bertanya (12 - 17)
  bab08SimplePresent,
  bab09PresentContinuous,
  bab10SimplePast,
  bab13WhQuestions,
  bab11SimpleFuture,
  bab18PresentPerfect,
  // Fase 4: Ekspresi, Kalimat Majemuk & Percakapan Nyata (18 - 21)
  bab15BasicModals,
  bab17AdjectivesComparatives,
  bab20Conjunctions,
  bab21DailyExpressions,
];

export const CHAPTER_BY_SLUG: ReadonlyMap<string, ServerChapter> = new Map(
  ALL_CHAPTERS.map((chapter) => [chapter.slug, chapter])
);

const CHAPTER_INDEX_BY_SLUG: ReadonlyMap<string, number> = new Map(
  ALL_CHAPTERS.map((chapter, index) => [chapter.slug, index])
);

export function getAllChapterSummaries(): ChapterSummary[] {
  return ALL_CHAPTERS.map((chapter) => ({
    id: chapter.id,
    slug: chapter.slug,
    order: chapter.order,
    title: chapter.title,
    titleEn: chapter.titleEn,
    description: chapter.description,
    estimatedMinutes: chapter.estimatedMinutes,
    lessonCount: chapter.lessons.length,
    lessonIds: chapter.lessons.map((lesson) => lesson.id),
    questionCount: chapter.exercises.length,
  }));
}

export function getServerChapterBySlug(slug: string): ServerChapter | undefined {
  return CHAPTER_BY_SLUG.get(slug);
}

export function getChapterNavigation(slug: string): ChapterNavigation {
  const index = CHAPTER_INDEX_BY_SLUG.get(slug);
  if (index === undefined) {
    return { previous: null, next: null };
  }

  const prev = index > 0 ? ALL_CHAPTERS[index - 1] : undefined;
  const next = index < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[index + 1] : undefined;

  return {
    previous: prev
      ? { slug: prev.slug, order: prev.order, title: prev.title }
      : null,
    next: next
      ? { slug: next.slug, order: next.order, title: next.title }
      : null,
  };
}
