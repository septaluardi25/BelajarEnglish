import { z } from 'zod';

// ============================================================================
// 1. Blok Konten Materi (7 Varian Discriminated Union)
// ============================================================================

export const HeadingBlockSchema = z.object({
  type: z.literal('heading'),
  text: z.string().min(1),
});

export const ParagraphBlockSchema = z.object({
  type: z.literal('paragraph'),
  text: z.string().min(1),
});

export const ExampleBlockSchema = z.object({
  type: z.literal('example'),
  en: z.string().min(1),
  id: z.string().min(1),
  note: z.string().min(1).optional(),
  audioText: z.string().min(1).optional(),
});

export const FormulaExampleSchema = z.object({
  en: z.string().min(1),
  id: z.string().min(1),
  audioText: z.string().min(1).optional(),
});

export const FormulaBlockSchema = z.object({
  type: z.literal('formula'),
  label: z.string().min(1),
  pattern: z.string().min(1),
  examples: z.array(FormulaExampleSchema).min(1),
});

export const TableBlockSchema = z.object({
  type: z.literal('table'),
  caption: z.string().min(1).optional(),
  headers: z.array(z.string().min(1)).min(2),
  rows: z.array(z.array(z.string())).min(1),
  audioColumns: z.array(z.number().int().nonnegative()),
});

export const VocabItemSchema = z.object({
  en: z.string().min(1),
  id: z.string().min(1),
  audioText: z.string().min(1).optional(),
});

export const VocabBlockSchema = z.object({
  type: z.literal('vocab'),
  items: z.array(VocabItemSchema).min(1),
});

export const TipBlockSchema = z.object({
  type: z.literal('tip'),
  variant: z.enum(['info', 'warning']),
  text: z.string().min(1),
});

export const ContentBlockSchema = z.discriminatedUnion('type', [
  HeadingBlockSchema,
  ParagraphBlockSchema,
  ExampleBlockSchema,
  FormulaBlockSchema,
  TableBlockSchema,
  VocabBlockSchema,
  TipBlockSchema,
]);

// ============================================================================
// 2. Sub-Materi (Lesson) & Opsi Pilihan Ganda
// ============================================================================

export const LessonSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  blocks: z.array(ContentBlockSchema).min(1),
});

export const OptionIdSchema = z.enum(['A', 'B', 'C', 'D']);

export const MultipleChoiceOptionSchema = z.object({
  id: OptionIdSchema,
  text: z.string().min(1),
});

// ============================================================================
// 3. Soal Latihan: Versi PUBLIK (tanpa kunci) vs Versi SERVER (lengkap)
// ============================================================================

export const PublicMultipleChoiceQuestionSchema = z.object({
  id: z.string().min(1),
  type: z.literal('multiple_choice'),
  prompt: z.string().min(1),
  options: z.array(MultipleChoiceOptionSchema).length(4),
});

export const PublicEssayQuestionSchema = z.object({
  id: z.string().min(1),
  type: z.literal('essay'),
  prompt: z.string().min(1),
});

export const PublicQuestionSchema = z.discriminatedUnion('type', [
  PublicMultipleChoiceQuestionSchema,
  PublicEssayQuestionSchema,
]);

export const ServerMultipleChoiceQuestionSchema = PublicMultipleChoiceQuestionSchema.extend({
  correctOptionId: OptionIdSchema,
  explanation: z.string().min(1),
});

export const ServerEssayQuestionSchema = PublicEssayQuestionSchema.extend({
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  sampleAnswer: z.string().min(1),
  explanation: z.string().min(1),
});

export const ServerQuestionSchema = z.discriminatedUnion('type', [
  ServerMultipleChoiceQuestionSchema,
  ServerEssayQuestionSchema,
]);

// ============================================================================
// 4. Bab (Chapter): Summary, Navigation, Public Detail & Server Model
// ============================================================================

export const ChapterSummarySchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  order: z.number().int().positive(),
  title: z.string().min(1),
  titleEn: z.string().min(1),
  description: z.string().min(1).max(140),
  estimatedMinutes: z.number().int().positive(),
  lessonCount: z.number().int().positive(),
  lessonIds: z.array(z.string().min(1)).min(1),
  questionCount: z.number().int().positive(),
});

export const ChapterNavRefSchema = z.object({
  slug: z.string().min(1),
  order: z.number().int().positive(),
  title: z.string().min(1),
});

export const ChapterNavigationSchema = z.object({
  previous: ChapterNavRefSchema.nullable(),
  next: ChapterNavRefSchema.nullable(),
});

export const PublicChapterDetailSchema = ChapterSummarySchema.extend({
  lessons: z.array(LessonSchema).min(1),
  exercises: z.array(PublicQuestionSchema).length(10),
  sources: z.array(z.string().min(1)).min(1),
});

export const ChaptersListResponseSchema = z.object({
  chapters: z.array(ChapterSummarySchema),
});

export const ChapterDetailResponseSchema = z.object({
  chapter: PublicChapterDetailSchema,
  navigation: ChapterNavigationSchema,
});

export const ServerChapterSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  order: z.number().int().positive(),
  title: z.string().min(1),
  titleEn: z.string().min(1),
  description: z.string().min(1).max(140),
  estimatedMinutes: z.number().int().positive(),
  lessons: z.array(LessonSchema).min(1),
  exercises: z.array(ServerQuestionSchema).length(10),
  sources: z.array(z.string().min(1)).min(1),
});

// ============================================================================
// 5. Request & Response Penilaian Kuis, Health & Error Standar
// ============================================================================

export const HealthResponseSchema = z.object({
  status: z.literal('ok'),
  chapterCount: z.number().int().nonnegative(),
});

export const CheckQuizRequestSchema = z
  .object({
    answers: z
      .record(
        z
          .string()
          .min(1)
          .max(64)
          .regex(/^[a-z0-9-]+-q\d+$/, 'Format ID soal tidak valid.'),
        z.string().max(300)
      )
      .refine(
        (obj) => Object.keys(obj).length <= 20,
        'Jumlah jawaban melebihi batas maksimal (20).'
      ),
  })
  .strict();

export const GradedQuestionResultSchema = z.object({
  questionId: z.string().min(1),
  type: z.enum(['multiple_choice', 'essay']),
  isCorrect: z.boolean(),
  userAnswer: z.string(),
  correctAnswer: z.string().min(1),
  correctOptionId: OptionIdSchema.optional(),
  explanation: z.string().min(1),
});

export const CheckQuizResponseSchema = z.object({
  chapterSlug: z.string().min(1),
  score: z.number().int().nonnegative(),
  totalQuestions: z.number().int().positive(),
  percentage: z.number().int().min(0).max(100),
  passed: z.boolean(),
  results: z.array(GradedQuestionResultSchema),
});

export const ApiErrorDetailSchema = z.object({
  path: z.string(),
  message: z.string(),
});

export const ApiErrorResponseSchema = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
    details: z.array(ApiErrorDetailSchema).optional(),
  }),
});

// ============================================================================
// 5b. Kamus Kata Kerja (Verb 1, 2, 3)
// ============================================================================

export const VerbTypeSchema = z.enum(['irregular', 'regular']);
export const VerbPatternSchema = z.enum(['AAA', 'ABB', 'ABC', 'ABA', 'REGULAR']);

export const VerbEntrySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  v1: z.string().min(1),
  v2: z.string().min(1),
  v3: z.string().min(1),
  meaningId: z.string().min(1),
  type: VerbTypeSchema,
  pattern: VerbPatternSchema,
  exampleEn: z.string().min(1),
  exampleId: z.string().min(1),
  v1AudioText: z.string().min(1).optional(),
  v2AudioText: z.string().min(1).optional(),
  v3AudioText: z.string().min(1).optional(),
  exampleAudioText: z.string().min(1).optional(),
});

export const VerbsListResponseSchema = z.object({
  verbs: z.array(VerbEntrySchema).min(1),
});

// ============================================================================
// 6. Exported TypeScript Types (Inferred from Zod Schemas)
// ============================================================================

export type HeadingBlock = z.infer<typeof HeadingBlockSchema>;
export type ParagraphBlock = z.infer<typeof ParagraphBlockSchema>;
export type ExampleBlock = z.infer<typeof ExampleBlockSchema>;
export type FormulaExample = z.infer<typeof FormulaExampleSchema>;
export type FormulaBlock = z.infer<typeof FormulaBlockSchema>;
export type TableBlock = z.infer<typeof TableBlockSchema>;
export type VocabItem = z.infer<typeof VocabItemSchema>;
export type VocabBlock = z.infer<typeof VocabBlockSchema>;
export type TipBlock = z.infer<typeof TipBlockSchema>;
export type ContentBlock = z.infer<typeof ContentBlockSchema>;

export type Lesson = z.infer<typeof LessonSchema>;
export type OptionId = z.infer<typeof OptionIdSchema>;
export type MultipleChoiceOption = z.infer<typeof MultipleChoiceOptionSchema>;

export type PublicMultipleChoiceQuestion = z.infer<typeof PublicMultipleChoiceQuestionSchema>;
export type PublicEssayQuestion = z.infer<typeof PublicEssayQuestionSchema>;
export type PublicQuestion = z.infer<typeof PublicQuestionSchema>;

export type ServerMultipleChoiceQuestion = z.infer<typeof ServerMultipleChoiceQuestionSchema>;
export type ServerEssayQuestion = z.infer<typeof ServerEssayQuestionSchema>;
export type ServerQuestion = z.infer<typeof ServerQuestionSchema>;

export type ChapterSummary = z.infer<typeof ChapterSummarySchema>;
export type ChapterNavRef = z.infer<typeof ChapterNavRefSchema>;
export type ChapterNavigation = z.infer<typeof ChapterNavigationSchema>;
export type PublicChapterDetail = z.infer<typeof PublicChapterDetailSchema>;
export type ChaptersListResponse = z.infer<typeof ChaptersListResponseSchema>;
export type ChapterDetailResponse = z.infer<typeof ChapterDetailResponseSchema>;
export type ServerChapter = z.infer<typeof ServerChapterSchema>;

export type HealthResponse = z.infer<typeof HealthResponseSchema>;
export type CheckQuizRequest = z.infer<typeof CheckQuizRequestSchema>;
export type GradedQuestionResult = z.infer<typeof GradedQuestionResultSchema>;
export type CheckQuizResponse = z.infer<typeof CheckQuizResponseSchema>;
export type ApiErrorDetail = z.infer<typeof ApiErrorDetailSchema>;
export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;

export type VerbType = z.infer<typeof VerbTypeSchema>;
export type VerbPattern = z.infer<typeof VerbPatternSchema>;
export type VerbEntry = z.infer<typeof VerbEntrySchema>;
export type VerbsListResponse = z.infer<typeof VerbsListResponseSchema>;
