import { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch, type FieldErrors } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useParams } from 'react-router';
import { z } from 'zod';
import type {
  ChapterNavigation,
  CheckQuizResponse,
  GradedQuestionResult,
  PublicChapterDetail,
  PublicEssayQuestion,
  PublicMultipleChoiceQuestion,
} from '../../shared/schemas.js';
import { ErrorState } from '../components/common/ErrorState.js';
import { Icon } from '../components/common/Icon.js';
import { LoadingState } from '../components/common/LoadingState.js';
import { EssayItem } from '../components/quiz/EssayItem.js';
import { MultipleChoiceItem } from '../components/quiz/MultipleChoiceItem.js';
import { QuizResultSummary } from '../components/quiz/QuizResultSummary.js';
import { useChapter, useCheckQuiz } from '../hooks/useChapters.js';
import { ApiError } from '../lib/api.js';
import { useProgressStore } from '../store/progressStore.js';
import { NotFoundPage } from './NotFoundPage.js';

type QuizFormValues = Record<string, string>;

interface QuizFormProps {
  chapter: PublicChapterDetail;
  navigation: ChapterNavigation;
}

function QuizForm({ chapter, navigation }: QuizFormProps) {
  const [gradedResponse, setGradedResponse] =
    useState<CheckQuizResponse | null>(null);

  const checkQuizMutation = useCheckQuiz(chapter.slug);

  const { formSchema, emptyDefaults } = useMemo(() => {
    const shape: Record<string, z.ZodString> = {};
    const defaults: QuizFormValues = {};

    for (const question of chapter.exercises) {
      shape[question.id] = z
        .string()
        .trim()
        .min(1, 'Soal ini wajib dijawab.');
      defaults[question.id] = '';
    }

    return {
      formSchema: z.object(shape),
      emptyDefaults: defaults,
    };
  }, [chapter.exercises]);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<QuizFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: emptyDefaults,
  });

  const multipleChoiceQuestions = useMemo(
    () =>
      chapter.exercises.filter(
        (q): q is PublicMultipleChoiceQuestion => q.type === 'multiple_choice'
      ),
    [chapter.exercises]
  );
  const essayQuestions = useMemo(
    () =>
      chapter.exercises.filter(
        (q): q is PublicEssayQuestion => q.type === 'essay'
      ),
    [chapter.exercises]
  );

  const mcIds = useMemo(
    () => multipleChoiceQuestions.map((q) => q.id),
    [multipleChoiceQuestions]
  );
  const watchedMcArray = useWatch({ control, name: mcIds });
  const watchedMcById = useMemo(() => {
    const map: Record<string, string> = {};
    mcIds.forEach((id, idx) => {
      map[id] = watchedMcArray[idx] ?? '';
    });
    return map;
  }, [mcIds, watchedMcArray]);

  const resultByQuestionId = useMemo(() => {
    const map = new Map<string, GradedQuestionResult>();
    if (gradedResponse) {
      for (const item of gradedResponse.results) {
        map.set(item.questionId, item);
      }
    }
    return map;
  }, [gradedResponse]);

  const isLocked = Boolean(gradedResponse) || checkQuizMutation.isPending;

  const onValidSubmit = (values: QuizFormValues) => {
    checkQuizMutation.mutate(values, {
      onSuccess: (response) => {
        setGradedResponse(response);
        window.scrollTo(0, 0);
      },
    });
  };

  const onInvalidSubmit = (formErrors: FieldErrors<QuizFormValues>) => {
    toast.error('Masih ada soal yang belum dijawab.');
    const firstErrorQuestion = chapter.exercises.find(
      (q) => formErrors[q.id] !== undefined
    );
    if (firstErrorQuestion) {
      const target = document.getElementById(
        `question-${firstErrorQuestion.id}`
      );
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleRetry = () => {
    reset(emptyDefaults);
    setGradedResponse(null);
    checkQuizMutation.reset();
    window.scrollTo(0, 0);
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 lg:py-10">
      {/* Top Header */}
      <header className="flex flex-col gap-3 border-b border-border pb-5">
        <Link
          to={`/bab/${chapter.slug}`}
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-pink-700 transition-colors hover:text-pink-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
        >
          <Icon name="arrow_back" className="text-[18px]" />
          <span>Kembali ke Materi Bab {chapter.order}</span>
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-pink-600">
              {chapter.titleEn}
            </p>
            <h1 className="mt-0.5 text-2xl font-extrabold text-ink-900 sm:text-[30px]">
              Latihan Bab {chapter.order}: {chapter.title}
            </h1>
          </div>

          <span className="inline-flex items-center rounded-full border border-pink-200 bg-pink-50 px-3.5 py-1 text-xs font-semibold text-pink-700 tabular-nums">
            {essayQuestions.length > 0
              ? `${chapter.exercises.length} Soal: ${multipleChoiceQuestions.length} Pilihan Ganda & ${essayQuestions.length} Essay`
              : `${multipleChoiceQuestions.length} Soal Pilihan Ganda`}
          </span>
        </div>
      </header>

      {/* Graded Result Summary Banner */}
      {gradedResponse ? (
        <QuizResultSummary
          result={gradedResponse}
          chapterSlug={chapter.slug}
          chapterOrder={chapter.order}
          nextChapter={navigation.next}
          onRetry={handleRetry}
        />
      ) : null}

      <form
        onSubmit={handleSubmit(onValidSubmit, onInvalidSubmit)}
        noValidate
        className="flex flex-col gap-8"
      >
        {/* Pilihan Ganda */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-ink-900">
              {essayQuestions.length > 0
                ? 'Bagian A — Pilihan Ganda'
                : 'Soal Pilihan Ganda'}
            </h2>
            <span className="text-xs font-semibold text-ink-500 tabular-nums">
              {multipleChoiceQuestions.length} Soal
            </span>
          </div>

          {multipleChoiceQuestions.map((question, idx) => (
            <MultipleChoiceItem
              key={question.id}
              question={question}
              number={idx + 1}
              selectedValue={watchedMcById[question.id] ?? ''}
              onSelect={(val) =>
                setValue(question.id, val, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              disabled={isLocked}
              errorMessage={errors[question.id]?.message}
              gradedResult={resultByQuestionId.get(question.id)}
            />
          ))}
        </section>

        {/* Bagian B: Essay Singkat (jika tersedia) */}
        {essayQuestions.length > 0 ? (
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-ink-900">
                Bagian B — Essay Singkat
              </h2>
              <span className="text-xs font-semibold text-ink-500 tabular-nums">
                {essayQuestions.length} Soal
              </span>
            </div>

            <p className="rounded-xl border border-pink-200 bg-pink-50 px-4 py-3 text-sm text-ink-600">
              Huruf besar/kecil dan tanda baca akhir diabaikan saat penilaian
              otomatis. Perhatikan penggunaan apostrof (seperti{' '}
              <strong className="font-semibold text-ink-900">it&apos;s</strong>{' '}
              vs <strong className="font-semibold text-ink-900">its</strong>).
            </p>

            {essayQuestions.map((question, idx) => (
              <EssayItem
                key={question.id}
                question={question}
                number={multipleChoiceQuestions.length + idx + 1}
                registration={register(question.id)}
                disabled={isLocked}
                errorMessage={errors[question.id]?.message}
                gradedResult={resultByQuestionId.get(question.id)}
              />
            ))}
          </section>
        ) : null}

        {/* Submit / Bottom Retry Actions */}
        <div className="pb-4">
          {!gradedResponse ? (
            <button
              type="submit"
              disabled={checkQuizMutation.isPending}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-pink-600 px-6 py-3 text-base font-semibold text-white shadow-[0_4px_12px_rgba(219,39,119,0.24)] transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Icon name="task_alt" className="text-[20px]" />
              <span>
                {checkQuizMutation.isPending
                  ? 'Memeriksa...'
                  : 'Periksa Jawaban'}
              </span>
            </button>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-pink-200 bg-surface px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-pink-600 hover:bg-pink-50"
              >
                <Icon name="replay" className="text-[18px]" />
                <span>Coba Lagi</span>
              </button>
              {navigation.next ? (
                <Link
                  to={`/bab/${navigation.next.slug}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700"
                >
                  <span>
                    Lanjut ke Bab {navigation.next.order}:{' '}
                    {navigation.next.title}
                  </span>
                  <Icon name="arrow_forward" className="text-[18px]" />
                </Link>
              ) : null}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

export function QuizPage() {
  const { slug } = useParams();
  const { data, isLoading, isError, error, refetch } = useChapter(slug);
  const setLastVisitedSlug = useProgressStore(
    (state) => state.setLastVisitedSlug
  );

  const chapterSlug = data?.chapter.slug;

  useEffect(() => {
    if (chapterSlug) {
      setLastVisitedSlug(chapterSlug);
    }
  }, [chapterSlug, setLastVisitedSlug]);

  if (isLoading) {
    return <LoadingState message="Memuat soal latihan..." cards={3} />;
  }

  if (isError) {
    if (error instanceof ApiError && error.status === 404) {
      return <NotFoundPage />;
    }
    return (
      <ErrorState
        message={error instanceof Error ? error.message : undefined}
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  if (!data) {
    return <NotFoundPage />;
  }

  return (
    <QuizForm
      key={data.chapter.slug}
      chapter={data.chapter}
      navigation={data.navigation}
    />
  );
}
