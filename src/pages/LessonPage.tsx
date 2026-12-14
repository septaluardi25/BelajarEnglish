import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link, useParams, useSearchParams } from 'react-router';
import { ErrorState } from '../components/common/ErrorState.js';
import { Icon } from '../components/common/Icon.js';
import { LoadingState } from '../components/common/LoadingState.js';
import { BlockRenderer } from '../components/lesson/BlockRenderer.js';
import { useChapter } from '../hooks/useChapters.js';
import { ApiError } from '../lib/api.js';
import { useProgressStore, type SpeechRate } from '../store/progressStore.js';
import { NotFoundPage } from './NotFoundPage.js';

const SPEED_OPTIONS: readonly { rate: SpeechRate; label: string }[] = [
  { rate: 1, label: 'Normal 1.0x' },
  { rate: 0.75, label: 'Pelan 0.75x' },
];

const VERB_REFERENCE_SLUGS = new Set([
  'simple-past',
  'present-perfect',
  'passive-voice',
]);

export function LessonPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const { data, isLoading, isError, error, refetch } = useChapter(slug);
  const completedLessonIds = useProgressStore(
    (state) => state.completedLessonIds
  );
  const markLessonComplete = useProgressStore(
    (state) => state.markLessonComplete
  );
  const setLastVisitedSlug = useProgressStore(
    (state) => state.setLastVisitedSlug
  );
  const speechRate = useProgressStore((state) => state.speechRate);
  const setSpeechRate = useProgressStore((state) => state.setSpeechRate);

  const chapterSlug = data?.chapter.slug;

  useEffect(() => {
    if (chapterSlug) {
      setLastVisitedSlug(chapterSlug);
    }
  }, [chapterSlug, setLastVisitedSlug]);

  const requestedLessonId = searchParams.get('materi');

  const hasInvalidLessonParam = Boolean(
    data &&
      requestedLessonId &&
      !data.chapter.lessons.some((lesson) => lesson.id === requestedLessonId)
  );

  useEffect(() => {
    if (hasInvalidLessonParam) {
      setSearchParams({}, { replace: true });
    }
  }, [hasInvalidLessonParam, setSearchParams]);

  if (isLoading) {
    return <LoadingState message="Memuat materi bab..." cards={2} />;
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

  const { chapter, navigation } = data;
  const matchedIndex = requestedLessonId
    ? chapter.lessons.findIndex((lesson) => lesson.id === requestedLessonId)
    : -1;
  const activeIndex = matchedIndex >= 0 ? matchedIndex : 0;
  const activeLesson = chapter.lessons[activeIndex];
  const nextLesson = chapter.lessons[activeIndex + 1];

  if (!activeLesson) {
    return <NotFoundPage />;
  }

  const isActiveLessonDone = completedLessonIds.includes(activeLesson.id);
  const formattedOrder = String(chapter.order).padStart(2, '0');
  const showVerbDictionaryShortcut = VERB_REFERENCE_SLUGS.has(chapter.slug);

  const handleSelectLesson = (lessonId: string) => {
    if (lessonId === activeLesson.id) {
      return;
    }
    setSearchParams({ materi: lessonId });
  };

  const handleMarkDone = () => {
    if (isActiveLessonDone) {
      return;
    }
    markLessonComplete(activeLesson.id);
    toast.success(`Materi ${chapter.order}.${activeIndex + 1} ditandai selesai!`);
  };

  const handleContinueNextLesson = () => {
    if (!nextLesson) {
      return;
    }
    if (!isActiveLessonDone) {
      markLessonComplete(activeLesson.id);
    }
    handleSelectLesson(nextLesson.id);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      {/* Mobile Horizontal Sub-Lesson Pills (< 1024px) */}
      <div className="mb-6 flex flex-col gap-3 lg:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-700 tabular-nums">
            Bab {formattedOrder} · {chapter.estimatedMinutes} mnt
          </span>
          <div className="flex items-center gap-2">
            {showVerbDictionaryShortcut ? (
              <Link
                to="/kamus-verb"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-3 py-1.5 text-xs font-semibold text-pink-700 transition-colors hover:border-pink-600 hover:bg-pink-100"
              >
                <Icon name="translate" className="text-[15px]" />
                <span>Kamus Verb</span>
              </Link>
            ) : null}
            <Link
              to={`/bab/${chapter.slug}/latihan`}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-pink-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-pink-700"
            >
              <Icon name="quiz" className="text-[16px]" />
              <span>Latihan</span>
            </Link>
          </div>
        </div>

        <nav
          aria-label={`Sub-materi Bab ${chapter.order}`}
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {chapter.lessons.map((lesson, idx) => {
            const isActive = lesson.id === activeLesson.id;
            const isDone = completedLessonIds.includes(lesson.id);

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => handleSelectLesson(lesson.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${
                  isActive
                    ? 'border border-pink-600 bg-pink-600 text-white'
                    : 'border border-border bg-surface text-ink-600 hover:border-pink-400 hover:bg-pink-50'
                }`}
              >
                {isDone ? (
                  <Icon
                    name="check_circle"
                    className={`text-[16px] ${
                      isActive ? 'text-white' : 'text-success'
                    }`}
                  />
                ) : null}
                <span>
                  Materi {chapter.order}.{idx + 1}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main 2-Column Layout (Desktop) / Single Column (Mobile) */}
      <div className="flex flex-col items-start gap-8 lg:flex-row">
        {/* Sticky Left Sidebar (Desktop >= 1024px) */}
        <aside className="hidden w-72 shrink-0 lg:sticky lg:top-24 lg:block">
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-[0_2px_6px_rgba(219,39,119,0.05)]">
            <div>
              <span className="inline-flex items-center rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-700 tabular-nums">
                Bab {formattedOrder} · {chapter.estimatedMinutes} mnt
              </span>
              <h2 className="mt-2.5 text-lg font-bold text-ink-900">
                Daftar Sub-Materi
              </h2>
            </div>

            <nav
              aria-label={`Sub-materi Bab ${chapter.order}`}
              className="flex flex-col gap-2"
            >
              {chapter.lessons.map((lesson, idx) => {
                const isActive = lesson.id === activeLesson.id;
                const isDone = completedLessonIds.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleSelectLesson(lesson.id)}
                    className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${
                      isActive
                        ? 'border-pink-400 border-l-4 border-l-pink-600 bg-pink-50 text-ink-900'
                        : 'border-border bg-surface text-ink-600 hover:border-pink-400 hover:bg-canvas hover:text-ink-900'
                    }`}
                  >
                    <Icon
                      name={isDone ? 'check_circle' : 'article'}
                      className={`mt-0.5 shrink-0 text-[18px] ${
                        isDone
                          ? 'text-success'
                          : isActive
                            ? 'text-pink-600'
                            : 'text-ink-500'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-ink-900">
                        Materi {chapter.order}.{idx + 1}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-ink-600">
                        {lesson.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2 border-t border-border pt-4">
              <Link
                to={`/bab/${chapter.slug}/latihan`}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-pink-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                <Icon name="quiz" className="text-[18px]" />
                <span>Mulai Latihan Bab {chapter.order}</span>
              </Link>
              {showVerbDictionaryShortcut ? (
                <Link
                  to="/kamus-verb"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-pink-200 bg-pink-50 px-4 py-2 text-xs font-semibold text-pink-700 transition-colors hover:border-pink-600 hover:bg-pink-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
                >
                  <Icon name="translate" className="text-[16px]" />
                  <span>Buka Kamus Verb 1–2–3</span>
                </Link>
              ) : null}
            </div>
          </div>
        </aside>

        {/* Main Reading Column */}
        <article className="flex w-full min-w-0 max-w-3xl flex-1 flex-col gap-6">
          {/* Breadcrumb, Title & Audio Speed Control */}
          <header className="flex flex-col gap-3 border-b border-border pb-5">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink-500"
            >
              <Link to="/" className="hover:text-ink-900">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/bab" className="hover:text-ink-900">
                Daftar Bab
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-pink-700">
                Bab {chapter.order}: {chapter.title}
              </span>
            </nav>

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-pink-600">
                  {chapter.titleEn}
                </p>
                <h1 className="mt-1 text-2xl leading-tight font-extrabold text-ink-900 text-balance sm:text-[30px]">
                  Materi {chapter.order}.{activeIndex + 1} —{' '}
                  {activeLesson.title}
                </h1>
              </div>

              <div
                className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-surface p-1"
                role="group"
                aria-label="Kecepatan suara materi"
              >
                {SPEED_OPTIONS.map((opt) => {
                  const active = speechRate === opt.rate;
                  return (
                    <button
                      key={opt.rate}
                      type="button"
                      onClick={() => setSpeechRate(opt.rate)}
                      aria-pressed={active}
                      className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-pink-600 ${
                        active
                          ? 'bg-pink-600 text-white'
                          : 'text-ink-600 hover:bg-pink-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </header>

          {/* Lesson Content Blocks */}
          <div className="flex flex-col gap-5">
            {activeLesson.blocks.map((block, blockIdx) => (
              <BlockRenderer
                key={`${activeLesson.id}-${blockIdx}`}
                block={block}
                speechIdPrefix={`${activeLesson.id}-b${blockIdx}`}
              />
            ))}
          </div>

          {/* Bottom Lesson Completion & Next Action */}
          <div className="flex flex-col items-stretch justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleMarkDone}
              disabled={isActiveLessonDone}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${
                isActiveLessonDone
                  ? 'border-success-border bg-success-soft text-success cursor-default'
                  : 'border-pink-400/70 bg-pink-200 text-ink-900 hover:bg-pink-100'
              }`}
            >
              <Icon name="check_circle" className="text-[20px]" />
              <span>
                {isActiveLessonDone
                  ? 'Materi Selesai'
                  : 'Tandai Materi Selesai'}
              </span>
            </button>

            {nextLesson ? (
              <button
                type="button"
                onClick={handleContinueNextLesson}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                <span>
                  Lanjut ke Materi {chapter.order}.{activeIndex + 2}
                </span>
                <Icon name="arrow_forward" className="text-[20px]" />
              </button>
            ) : (
              <Link
                to={`/bab/${chapter.slug}/latihan`}
                onClick={() => {
                  if (!isActiveLessonDone) {
                    markLessonComplete(activeLesson.id);
                  }
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(219,39,119,0.22)] transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                <Icon name="quiz" className="text-[18px]" />
                <span>Mulai Latihan Bab {chapter.order}</span>
                <Icon name="arrow_forward" className="text-[20px]" />
              </Link>
            )}
          </div>

          {/* Sources Section */}
          <details className="rounded-2xl border border-border bg-surface p-4 text-sm text-ink-600">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-ink-900">
              <span className="inline-flex items-center gap-2">
                <Icon name="library_books" className="text-[18px] text-pink-600" />
                Sumber Referensi Bab {chapter.order}
              </span>
              <Icon name="expand_more" className="text-[20px] text-ink-500" />
            </summary>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-ink-600 sm:text-sm">
              {chapter.sources.map((source, idx) => (
                <li key={idx}>{source}</li>
              ))}
            </ul>
          </details>

          {/* Previous / Next Chapter Navigation */}
          <nav
            aria-label="Navigasi antar bab"
            className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2"
          >
            {navigation.previous ? (
              <Link
                to={`/bab/${navigation.previous.slug}`}
                className="flex min-h-[56px] items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-pink-400 hover:bg-pink-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                <Icon
                  name="arrow_back"
                  className="shrink-0 text-[20px] text-pink-600"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink-500">
                    Bab Sebelumnya
                  </p>
                  <p className="truncate text-sm font-semibold text-ink-900">
                    Bab {navigation.previous.order}: {navigation.previous.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {navigation.next ? (
              <Link
                to={`/bab/${navigation.next.slug}`}
                className="flex min-h-[56px] items-center justify-end gap-3 rounded-2xl border border-border bg-surface p-4 text-right transition-colors hover:border-pink-400 hover:bg-pink-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink-500">
                    Bab Berikutnya
                  </p>
                  <p className="truncate text-sm font-semibold text-ink-900">
                    Bab {navigation.next.order}: {navigation.next.title}
                  </p>
                </div>
                <Icon
                  name="arrow_forward"
                  className="shrink-0 text-[20px] text-pink-600"
                />
              </Link>
            ) : null}
          </nav>
        </article>
      </div>
    </div>
  );
}
