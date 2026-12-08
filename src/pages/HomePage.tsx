import { Link } from 'react-router';
import { ErrorState } from '../components/common/ErrorState.js';
import { Icon } from '../components/common/Icon.js';
import { LoadingState } from '../components/common/LoadingState.js';
import { ProgressBar } from '../components/common/ProgressBar.js';
import { useChapters } from '../hooks/useChapters.js';
import {
  getChapterStatus,
  getOverallProgress,
  getRecommendedChapterSlug,
} from '../lib/progress.js';
import { useProgressStore } from '../store/progressStore.js';

function buildFeatures(chapterCount: number) {
  return [
    {
      icon: 'menu_book',
      title: `Materi Terstruktur ${chapterCount} Bab`,
      description:
        'Disusun bertahap dari alfabet, angka, waktu, to be, 6 tenses inti, kalimat majemuk A2, hingga percakapan sehari-hari.',
      to: '/bab',
      ctaLabel: `Lihat ${chapterCount} Bab`,
    },
    {
      icon: 'translate',
      title: 'Kamus Verb 1, 2, 3 & Suara',
      description:
        'Cari kata kerja regular & irregular lengkap dengan suara en-US (normal 1.0x atau pelan 0.75x).',
      to: '/kamus-verb',
      ctaLabel: 'Buka Kamus Verb',
    },
    {
      icon: 'quiz',
      title: 'Latihan 10 Soal Pilihan Ganda',
      description:
        'Uji pemahaman setiap bab dengan koreksi otomatis di server, skor instan, dan pembahasan lengkap.',
      to: '/bab',
      ctaLabel: 'Pilih Bab Latihan',
    },
  ] as const;
}

function formatChapterNumber(order: number): string {
  return `Bab ${String(order).padStart(2, '0')}`;
}

export function HomePage() {
  const { data: chapters, isLoading, isError, error, refetch } = useChapters();
  const completedLessonIds = useProgressStore(
    (state) => state.completedLessonIds
  );
  const quizResults = useProgressStore((state) => state.quizResults);
  const lastVisitedSlug = useProgressStore((state) => state.lastVisitedSlug);

  if (isLoading) {
    return <LoadingState message="Memuat beranda Learn English..." cards={3} />;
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
  const recommendedSlug = getRecommendedChapterSlug(
    chapters,
    lastVisitedSlug,
    quizResults
  );
  const recommendedChapter = recommendedSlug
    ? chapters.find((chapter) => chapter.slug === recommendedSlug)
    : undefined;

  const hasAnyProgress =
    completedLessonIds.length > 0 ||
    Object.keys(quizResults).length > 0 ||
    lastVisitedSlug !== null;

  const primaryCtaTo = recommendedChapter
    ? `/bab/${recommendedChapter.slug}`
    : '/bab';

  const primaryCtaLabel = !hasAnyProgress
    ? 'Mulai Belajar Sekarang'
    : recommendedChapter
      ? `Lanjutkan Bab ${recommendedChapter.order}: ${recommendedChapter.title}`
      : `Tinjau Semua ${chapters.length} Bab`;

  const cardActionLabel = !hasAnyProgress
    ? 'Mulai dari Bab 1: Alfabet & Salam'
    : recommendedChapter
      ? `Lanjutkan Bab ${recommendedChapter.order}: ${recommendedChapter.title}`
      : `Lihat Semua ${chapters.length} Bab`;

  const previewChapters = chapters.slice(0, 3);
  const features = buildFeatures(chapters.length);

  return (
    <div className="overflow-x-clip">
      {/* Hero Section — Soft Pastel Blue Anchor (#BFDBFE) blending smoothly into canvas (tanpa garis pembatas) */}
      <section className="bg-gradient-to-b from-blue-200 via-blue-100/70 to-canvas py-10 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div className="flex flex-col items-start gap-5 lg:col-span-7 lg:gap-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/50 bg-surface/90 px-3.5 py-1 text-xs font-semibold text-blue-700">
              <Icon name="auto_awesome" className="text-[15px] text-blue-600" />
              Learn English · Kurikulum Pemula
            </span>

            <h1 className="text-[28px] leading-[1.15] font-extrabold tracking-tight text-ink-900 text-balance lg:text-[40px]">
              Belajar Bahasa Inggris{' '}
              <span className="text-blue-700">dari Nol</span>, Terstruktur &amp;
              Mudah Dipahami
            </h1>

            <p className="max-w-prose text-base leading-relaxed text-ink-600 text-pretty">
              Kuasai dasar bahasa Inggris melalui {chapters.length} bab
              terstruktur lengkap dengan penjelasan bahasa Indonesia, contoh
              suara pelafalan, kamus verb 1-2-3, serta latihan pilihan ganda
              interaktif.
            </p>

            <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center">
              <Link
                to={primaryCtaTo}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(37,99,235,0.24)] transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:w-auto"
              >
                <span>{primaryCtaLabel}</span>
                <Icon name="arrow_forward" className="text-[20px]" />
              </Link>

              <Link
                to="/bab"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-blue-400/60 bg-surface/90 px-5 py-3 text-sm font-semibold text-ink-900 transition-colors hover:border-blue-600 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto"
              >
                <Icon name="menu_book" className="text-[18px] text-blue-600" />
                <span>Lihat {chapters.length} Bab</span>
              </Link>
            </div>
          </div>

          {/* Floating Pure White Progress Card */}
          <div className="lg:col-span-5">
            <article className="rounded-2xl border border-border bg-surface p-6 shadow-[0_10px_24px_-6px_rgba(37,99,235,0.14)]">
              <header className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-ink-900">
                    Progres Kamu
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-ink-600 tabular-nums">
                    {overall.passedCount} dari {overall.totalCount} Bab Lulus (
                    {overall.percentage}%)
                  </p>
                </div>

                {recommendedChapter ? (
                  <span className="inline-flex shrink-0 items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 tabular-nums">
                    {formatChapterNumber(recommendedChapter.order)}
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-success-border bg-success-soft px-3 py-1 text-xs font-semibold text-success">
                    <Icon name="check_circle" className="text-[14px]" />
                    Selesai!
                  </span>
                )}
              </header>

              <div className="mb-5">
                <ProgressBar
                  value={overall.percentage}
                  label={`Progres belajar ${overall.percentage} persen`}
                  size="sm"
                />
                <p className="mt-2.5 text-xs font-semibold text-ink-500">
                  {recommendedChapter
                    ? `Materi berikutnya: ${recommendedChapter.title} (${recommendedChapter.titleEn})`
                    : `Selamat! Kamu sudah lulus seluruh ${chapters.length} bab dasar.`}
                </p>
              </div>

              <Link
                to={primaryCtaTo}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-blue-400/70 bg-blue-200 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span className="truncate">{cardActionLabel}</span>
                <Icon name="play_arrow" className="text-[20px]" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 3 Feature Cards */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 lg:gap-6">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 shadow-[0_2px_6px_rgba(37,99,235,0.05)]"
            >
              <div className="flex flex-col gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                  <Icon name={feature.icon} className="text-[22px]" />
                </div>
                <h2 className="text-lg font-semibold text-ink-900">
                  {feature.title}
                </h2>
                <p className="text-base leading-relaxed text-ink-600 text-pretty">
                  {feature.description}
                </p>
              </div>
              <Link
                to={feature.to}
                className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>{feature.ctaLabel}</span>
                <Icon name="arrow_forward" className="text-[16px]" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Preview First 3 Chapters */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[22px] font-bold text-ink-900">
              Pratinjau Kurikulum
            </h2>
            <p className="mt-1 text-base text-ink-600">
              Mulai bertahap dari tiga bab pertama sebelum masuk ke pola kalimat
              dan tenses.
            </p>
          </div>
          <Link
            to="/bab"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span>Lihat Semua {chapters.length} Bab</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 lg:gap-6">
          {previewChapters.map((chapter) => {
            const status = getChapterStatus(
              chapter,
              completedLessonIds,
              quizResults
            );
            const quiz = quizResults[chapter.slug];

            return (
              <Link
                key={chapter.id}
                to={`/bab/${chapter.slug}`}
                className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 shadow-[0_2px_6px_rgba(37,99,235,0.05)] transition-all duration-150 hover:border-blue-400 hover:shadow-[0_10px_24px_-6px_rgba(37,99,235,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex shrink-0 items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 tabular-nums">
                      {formatChapterNumber(chapter.order)}
                    </span>

                    {status === 'completed' ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-success-border bg-success-soft px-3 py-1 text-xs font-semibold text-success tabular-nums">
                        <Icon name="check_circle" className="text-[14px]" />
                        Lulus {quiz?.bestPercentage ?? 100}%
                      </span>
                    ) : status === 'in_progress' ? (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-blue-200 bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                        Sedang dipelajari
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-blue-100 bg-canvas px-3 py-1 text-xs font-semibold text-ink-500">
                        Belum dimulai
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-ink-900">
                    {chapter.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-blue-600">
                    {chapter.titleEn}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600 text-pretty">
                    {chapter.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3.5">
                  <span className="text-xs font-semibold text-ink-500 tabular-nums">
                    {chapter.lessonCount} materi · {chapter.questionCount} soal
                    · {chapter.estimatedMinutes} mnt
                  </span>
                  <Icon
                    name="arrow_forward"
                    className="text-[18px] text-blue-600 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
