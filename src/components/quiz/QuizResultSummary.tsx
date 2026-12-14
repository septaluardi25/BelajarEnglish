import { Link } from 'react-router';
import type {
  ChapterNavRef,
  CheckQuizResponse,
} from '../../../shared/schemas.js';
import { Icon } from '../common/Icon.js';

interface QuizResultSummaryProps {
  result: CheckQuizResponse;
  chapterSlug: string;
  chapterOrder: number;
  nextChapter: ChapterNavRef | null;
  onRetry: () => void;
}

export function QuizResultSummary({
  result,
  chapterSlug,
  chapterOrder,
  nextChapter,
  onRetry,
}: QuizResultSummaryProps) {
  return (
    <section
      aria-live="polite"
      className="flex flex-col justify-between gap-5 rounded-2xl border-2 border-pink-200 bg-surface p-5 shadow-[0_8px_20px_-6px_rgba(219,39,119,0.14)] sm:p-6"
    >
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-heading text-3xl font-extrabold text-ink-900 tabular-nums">
            {result.score} / {result.totalQuestions} ({result.percentage}%)
          </span>

          {result.passed ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-success-border bg-success-soft px-3.5 py-1 text-xs font-semibold text-success">
              <Icon name="check_circle" className="text-[16px]" />
              Lulus!
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-warning-border bg-warning-soft px-3.5 py-1 text-xs font-semibold text-warning">
              <Icon name="info" className="text-[16px]" />
              Perlu Latihan Lagi
            </span>
          )}
        </div>

        <p className="text-base text-ink-600">
          {result.passed
            ? `Bagus! Nilai kamu pada Bab ${chapterOrder} sudah memenuhi batas minimal kelulusan 70%.`
            : 'Nilai minimal lulus adalah 70%. Pelajari pembahasan tiap soal di bawah, lalu coba lagi!'}
        </p>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-pink-200 bg-surface px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-pink-600 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
        >
          <Icon name="replay" className="text-[18px]" />
          <span>Coba Lagi</span>
        </button>

        <Link
          to={`/bab/${chapterSlug}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-pink-400/70 bg-pink-200 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-pink-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
        >
          <Icon name="menu_book" className="text-[18px]" />
          <span>Kembali ke Materi</span>
        </Link>

        {nextChapter ? (
          <Link
            to={`/bab/${nextChapter.slug}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
          >
            <span>
              Lanjut ke Bab {nextChapter.order}: {nextChapter.title}
            </span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
        ) : (
          <Link
            to="/bab"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
          >
            <span>Lihat Semua Bab</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
        )}
      </div>
    </section>
  );
}
