import { Icon } from './Icon.js';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Gagal Memuat Data',
  message = 'Terjadi kesalahan saat menghubungi server. Periksa koneksimu lalu coba lagi.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="mx-auto max-w-xl px-4 py-14 text-center sm:px-6">
      <div className="rounded-2xl border border-error-border bg-surface p-6 shadow-xs sm:p-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-error-soft text-error">
          <Icon name="error" className="text-[28px]" />
        </div>
        <h2 className="mb-2 text-xl font-bold text-ink-900">{title}</h2>
        <p className="mb-6 text-base text-ink-600">{message}</p>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Icon name="refresh" className="text-[18px]" />
            Coba Lagi
          </button>
        ) : null}
      </div>
    </div>
  );
}
