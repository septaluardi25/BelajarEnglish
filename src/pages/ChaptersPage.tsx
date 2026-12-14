import { useMemo, useState } from 'react';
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
type PhaseFilter = 'all' | '1' | '2' | '3' | '4' | '5';

const PHASE_OPTIONS: readonly {
  id: PhaseFilter;
  label: string;
  minOrder: number;
  maxOrder: number;
}[] = [
  { id: 'all', label: 'Semua Fase', minOrder: 1, maxOrder: 999 },
  { id: '1', label: 'Fase 1 · Fondasi (01–04)', minOrder: 1, maxOrder: 4 },
  { id: '2', label: 'Fase 2 · Kalimat Dasar (05–11)', minOrder: 5, maxOrder: 11 },
  { id: '3', label: 'Fase 3 · 6 Tenses (12–18)', minOrder: 12, maxOrder: 18 },
  { id: '4', label: 'Fase 4 · Modals & Rather Than (19–25)', minOrder: 19, maxOrder: 25 },
  { id: '5', label: 'Fase 5 · Menengah & Dialog (26–30)', minOrder: 26, maxOrder: 30 },
];

function formatChapterNumber(order: number): string {
  return `Bab ${String(order).padStart(2, '0')}`;
}

export function ChaptersPage() {
  const [filter, setFilter] = useState<ChapterFilter>('all');
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>('all');
  const [search, setSearch] = useState('');

  const { data: chapters, isLoading, isError, error, refetch } = useChapters();
  const completedLessonIds = useProgressStore(
    (state) => state.completedLessonIds
  );
  const quizResults = useProgressStore((state) => state.quizResults);
  const lastVisitedSlug = useProgressStore((state) => state.lastVisitedSlug);
  const resetProgress = useProgressStore((state) => state.resetProgress);

  const visibleChapters = useMemo(() => {
    const list = chapters ?? [];
    const query = search.trim().toLowerCase();
    const activePhase = PHASE_OPTIONS.find((p) => p.id === phaseFilter);

    return list.filter((chapter) => {
      const status = getChapterStatus(chapter, completedLessonIds, quizResults);
      if (filter === 'passed' && status !== 'completed') {
        return false;
      }
      if (filter === 'incomplete' && status === 'completed') {
        return false;
      }
      if (
        activePhase &&
        activePhase.id !== 'all' &&
        (chapter.order < activePhase.minOrder ||
          chapter.order > activePhase.maxOrder)
      ) {
        return false;
      }
      if (!query) {
        return true;
      }
      const babLabel = `bab ${chapter.order} bab ${String(chapter.order).padStart(2, '0')}`;
      return (
        chapter.title.toLowerCase().includes(query) ||
        chapter.titleEn.toLowerCase().includes(query) ||
        chapter.description.toLowerCase().includes(query) ||
        chapter.slug.toLowerCase().includes(query) ||
        babLabel.includes(query)
      );
    });
  }, [chapters, completedLessonIds, quizResults, filter, phaseFilter, search]);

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

  const filterOptions: { id: ChapterFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Semua', count: chapters.length },
    {
      id: 'incomplete',
      label: 'Belum Selesai',
      count: incompleteChapters.length,
    },
    { id: 'passed', label: 'Lulus', count: passedChapters.length },
  ];

  const hasSearchOrPhaseFilter =
    search.trim().length > 0 || phaseFilter !== 'all';

  const resetAllFilters = () => {
    setSearch('');
    setFilter('all');
    setPhaseFilter('all');
  };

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
      <section className="bg-gradient-to-b from-pink-200 via-pink-100/70 to-canvas py-8 lg:py-12">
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

      {/* Search, Filter Pills & 30-Chapter Grid */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 shadow-[0_2px_6px_rgba(219,39,119,0.05)] sm:p-5">
          <div className="relative">
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[20px] text-ink-500"
            />
            <input
              type="search"
              maxLength={100}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari bab atau topik (mis. tenses, rather than, passive, modal)..."
              aria-label="Cari bab atau topik pembelajaran"
              className="h-12 w-full rounded-xl border border-border bg-canvas/50 pr-11 pl-11 text-base text-ink-900 placeholder:text-ink-500/70 transition-colors focus:border-pink-600 focus:bg-surface focus:ring-2 focus:ring-pink-200 focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Hapus pencarian bab"
                className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-ink-500 transition-colors hover:bg-pink-50 hover:text-ink-900"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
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

          <div
            className="flex flex-wrap items-center gap-2 border-t border-border pt-3"
            role="group"
            aria-label="Filter fase belajar"
          >
            <span className="text-xs font-semibold text-ink-500">Fase:</span>
            {PHASE_OPTIONS.map((phase) => {
              const active = phaseFilter === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPhaseFilter(phase.id)}
                  className={`inline-flex min-h-[36px] items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${
                    active
                      ? 'border border-pink-600 bg-pink-100 text-pink-800'
                      : 'border border-border bg-canvas text-ink-600 hover:border-pink-400 hover:bg-pink-50'
                  }`}
                >
                  {phase.label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleChapters.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-xs sm:p-12">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-200 bg-pink-50 text-pink-600">
              <Icon
                name={
                  hasSearchOrPhaseFilter
                    ? 'search_off'
                    : filter === 'passed'
                      ? 'emoji_events'
                      : 'celebration'
                }
                className="text-[28px]"
              />
            </div>
            <h2 className="mb-2 text-lg font-bold text-ink-900">
              {hasSearchOrPhaseFilter
                ? 'Bab Tidak Ditemukan'
                : filter === 'passed'
                  ? 'Belum Ada Bab yang Lulus'
                  : 'Semua Bab Sudah Lulus!'}
            </h2>
            <p className="mx-auto mb-6 max-w-md text-sm text-ink-600">
              {hasSearchOrPhaseFilter
                ? 'Coba kata kunci lain (misalnya "tenses", "rather than", atau "passive") atau reset filter yang aktif.'
                : filter === 'passed'
                  ? 'Mulai pelajari bab pertama dan raih skor minimal 70% pada kuis latihan untuk menandai bab lulus.'
                  : `Luar biasa! Kamu sudah menyelesaikan dan lulus seluruh ${chapters.length} bab bahasa Inggris.`}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
            >
              {hasSearchOrPhaseFilter
                ? 'Reset Pencarian & Filter'
                : `Lihat Semua ${chapters.length} Bab`}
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
