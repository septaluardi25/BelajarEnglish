import type {
  ChapterNavigation,
  ChapterSummary,
  ServerChapter,
} from '../../../shared/schemas.js';
import { bab01AlphabetGreetings } from './alphabet-greetings.js';
import { bab02Numbers } from './numbers.js';
import { bab16TimeDates } from './time-dates.js';
import { bab03Pronouns } from './pronouns.js';
import { bab04ToBe } from './to-be.js';
import { bab05Articles } from './articles.js';
import { bab06SingularPlural } from './singular-plural.js';
import { bab19PossessiveImperatives } from './possessive-imperatives.js';
import { bab07Demonstratives } from './demonstratives.js';
import { bab14ThereIsAre } from './there-is-are.js';
import { bab12Prepositions } from './prepositions.js';
import { bab08SimplePresent } from './simple-present.js';
import { bab09PresentContinuous } from './present-continuous.js';
import { bab10SimplePast } from './simple-past.js';
import { babPastContinuous } from './past-continuous.js';
import { bab13WhQuestions } from './wh-questions.js';
import { bab11SimpleFuture } from './simple-future.js';
import { bab18PresentPerfect } from './present-perfect.js';
import { bab15BasicModals } from './basic-modals.js';
import { babUsedToModals } from './used-to-modals.js';
import { bab17AdjectivesComparatives } from './adjectives-comparatives.js';
import { babQuantifiersIntensifiers } from './quantifiers-intensifiers.js';
import { babPreferencesRather } from './preferences-rather.js';
import { bab20Conjunctions } from './conjunctions.js';
import { babContrastConjunctions } from './contrast-conjunctions.js';
import { babGerundInfinitive } from './gerund-infinitive.js';
import { babConditionalsBasic } from './conditionals-basic.js';
import { babRelativeClauses } from './relative-clauses.js';
import { babPassiveVoice } from './passive-voice.js';
import { bab21DailyExpressions } from './daily-expressions.js';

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
  // Fase 3: 6 Tenses Inti & Bertanya (12 - 18)
  bab08SimplePresent,
  bab09PresentContinuous,
  bab10SimplePast,
  babPastContinuous,
  bab13WhQuestions,
  bab11SimpleFuture,
  bab18PresentPerfect,
  // Fase 4: Modals, Perbandingan, Preferensi & Penghubung (19 - 25)
  bab15BasicModals,
  babUsedToModals,
  bab17AdjectivesComparatives,
  babQuantifiersIntensifiers,
  babPreferencesRather,
  bab20Conjunctions,
  babContrastConjunctions,
  // Fase 5: Struktur Menengah (A2+/B1) & Percakapan Nyata (26 - 30)
  babGerundInfinitive,
  babConditionalsBasic,
  babRelativeClauses,
  babPassiveVoice,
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
