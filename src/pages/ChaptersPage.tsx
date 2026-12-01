import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router';
import { ErrorState } from '../components/common/ErrorState.js';
import { Icon } from '../components/common/Icon.js';
import { LoadingState } from '../components/common/LoadingState.js';
import { ProgressBar } from '../components/common/ProgressBar.js';
import { useChapters } from '../hooks/useChapters.js';
import {
  getChapterStatus,
  getCompletedLessonCount,
  getOverallProgress,
} from '../lib/progress.js';
import { useProgressStore } from '../store/progressStore.js';

type ChapterFilter = 'all' | 'incomplete' | 'passed';

function formatChapterNumber(order: number): string {
  return `Bab ${String(order).padStart(2, '0')}`;
}

export function ChaptersPage() {
  const [filter, setFilter] = useState<ChapterFilter>('all');

  const { data: chapters, isLoading, isError, error, refetch } = useChapters();
  const completedLessonIds = useProgressStore(
    (state) => state.completedLessonIds
  );
  const quizResults = useProgressStore((state) => state.quizResults);
  const lastVisitedSlug = useProgressStore((state) => state.lastVisitedSlug);
  const resetProgress = useProgressStore((state) => state.resetProgress);

  if (isLoading) {
    return <LoadingState message="Memuat daftar bab..." cards={6} />;
  }

  if (isError || !chapters) {
    return (
      <ErrorState
        message={error instanceof Error ? error.message : undefined}
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  const overall = getOverallProgress(chapters, quizResults);
  const passedChapters = chapters.filter(
    (chapter) =>
      getChapterStatus(chapter, completedLessonIds, quizResults) === 'completed'
  );
  const incompleteChapters = chapters.filter(
    (chapter) =>
      getChapterStatus(chapter, completedLessonIds, quizResults) !== 'completed'
  );

  const visibleChapters =
    filter === 'passed'
      ? passedChapters
      : filter === 'incomplete'
        ? incompleteChapters
        : chapters;

  const filterOptions: { id: ChapterFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Semua', count: chapters.length },
    {
      id: 'incomplete',
      label: 'Belum Selesai',
      count: incompleteChapters.length,
    },
    { id: 'passed', label: 'Lulus', count: passedChapters.length },
  ];

  const hasAnyProgress =
    completedLessonIds.length > 0 ||
    Object.keys(quizResults).length > 0 ||
    lastVisitedSlug !== null;

  const handleResetProgress = () => {
    if (!hasAnyProgress) {
      return;
    }
    const confirmed = window.confirm(
      'Yakin ingin menghapus seluruh progres belajar dan skor latihan? Tindakan ini tidak bisa dibatalkan.'
    );
    if (!confirmed) {
      return;
    }
    resetProgress();
    setFilter('all');
    toast.success('Progres belajar telah direset.');
  };

  return (
    <div className="overflow-x-clip">
      {/* Header & Overall Progress Card */}
      <section className="border-b border-pink-400/60 bg-gradient-to-b from-pink-200 via-pink-100/75 to-pink-50 py-8 lg:py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div className="flex flex-col gap-2 lg:col-span-7">
            <h1 className="text-[26px] leading-tight font-extrabold text-ink-900 text-balance lg:text-[34px]">
              Kurikulum Bahasa Inggris Dasar
            </h1>
            <p className="max-w-prose text-base leading-relaxed text-ink-600 text-pretty">
              {chapters.length} bab terstruktur untuk pemula. Selesaikan materi
              dan raih nilai minimal 70% pada latihan tiap bab untuk dinyatakan
              lulus.
            </p>
          </div>

          <div className="lg:col-span-5">
            <article className="rounded-2xl border border-border bg-surface p-5 shadow-[0_6px_18px_-4px_rgba(219,39,119,0.12)] sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-ink-900">
                    Progres Keseluruhan
                  </h2>
                  <p className="mt-0.5 text-sm font-semibold text-ink-600 tabular-nums">
                    {overall.passedCount} / {overall.totalCount} Bab Lulus (
                    {overall.percentage}%)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetProgress}
                  disabled={!hasAnyProgress}
                  aria-disabled={!hasAnyProgress}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink-600 transition-colors hover:border-pink-600 hover:bg-pink-50 hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-surface disabled:hover:text-ink-600"
                >
                  <Icon name="restart_alt" className="text-[16px]" />
                  <span>Reset Progres</span>
                </button>
              </div>

              <ProgressBar
                value={overall.percentage}
                label={`Progres keseluruhan ${overall.percentage} persen`}
                size="sm"
              />
            </article>
          </div>
        </div>
      </section>

      {/* Filter Pills & 11-Chapter Grid */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter status bab"
          >
            {filterOptions.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${
                    isActive
                      ? 'border border-pink-600 bg-pink-600 text-white'
                      : 'border border-border bg-surface text-ink-600 hover:border-pink-400 hover:bg-pink-50 hover:text-ink-900'
                  }`}
                >
                  {option.label} ({option.count})
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold text-ink-500 tabular-nums">
            Menampilkan {visibleChapters.length} dari {chapters.length} bab
          </p>
        </div>

        {visibleChapters.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-xs sm:p-12">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-200 bg-pink-50 text-pink-600">
              <Icon
                name={filter === 'passed' ? 'emoji_events' : 'celebration'}
                className="text-[28px]"
              />
            </div>
            <h2 className="mb-2 text-lg font-bold text-ink-900">
              {filter === 'passed'
                ? 'Belum Ada Bab yang Lulus'
                : 'Semua Bab Sudah Lulus!'}
            </h2>
            <p className="mx-auto mb-6 max-w-md text-sm text-ink-600">
              {filter === 'passed'
                ? 'Mulai pelajari bab pertama dan raih skor minimal 70% pada kuis latihan untuk menandai bab lulus.'
                : `Luar biasa! Kamu sudah menyelesaikan dan lulus seluruh ${chapters.length} bab bahasa Inggris dasar.`}
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
            >
              Lihat Semua {chapters.length} Bab
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {visibleChapters.map((chapter) => {
              const status = getChapterStatus(
                chapter,
                completedLessonIds,
                quizResults
              );
              const completedLessons = getCompletedLessonCount(
                chapter,
                completedLessonIds
              );
              const quiz = quizResults[chapter.slug];

              return (
                <Link
                  key={chapter.id}
                  to={`/bab/${chapter.slug}`}
                  className={`group flex h-full flex-col justify-between gap-4 rounded-2xl border bg-surface p-5 shadow-[0_2px_6px_rgba(219,39,119,0.05)] transition-all duration-150 hover:border-pink-600 hover:shadow-[0_10px_24px_-6px_rgba(219,39,119,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 sm:p-6 ${
                    status === 'in_progress'
                      ? 'border-pink-400'
                      : 'border-border'
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="inline-flex shrink-0 items-center rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-700 tabular-nums">
                        {formatChapterNumber(chapter.order)}
                      </span>

                      {status === 'completed' ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-success-border bg-success-soft px-3 py-1 text-xs font-semibold text-success tabular-nums">
                          <Icon name="check_circle" className="text-[14px]" />
                          Lulus {quiz?.bestPercentage ?? 100}%
                        </span>
                      ) : status === 'in_progress' ? (
                        <span className="inline-flex shrink-0 items-center rounded-full bg-pink-600 px-3 py-1 text-xs font-semibold text-white">
                          Sedang dipelajari
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center rounded-full border border-pink-100 bg-canvas px-3 py-1 text-xs font-semibold text-ink-500">
                          Belum dimulai
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-semibold text-ink-900">
                      {chapter.title}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-pink-600">
                      {chapter.titleEn}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600 text-pretty">
                      {chapter.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-3.5">
                    <span className="text-xs font-semibold text-ink-500 tabular-nums">
                      {completedLessons}/{chapter.lessonCount} materi ·{' '}
                      {chapter.questionCount} soal · {chapter.estimatedMinutes}{' '}
                      mnt
                    </span>
                    <Icon
                      name="arrow_forward"
                      className="text-[18px] text-pink-600 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
