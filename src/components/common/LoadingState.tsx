interface LoadingStateProps {
  message?: string;
  cards?: number;
}

export function LoadingState({
  message = 'Memuat materi...',
  cards = 3,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <p className="sr-only">{message}</p>
      <div className="mb-6 h-8 w-56 animate-pulse rounded-xl bg-pink-100" />
      <div className="mb-8 h-4 w-80 max-w-full animate-pulse rounded-lg bg-pink-100" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-border bg-surface p-5 shadow-xs"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="h-6 w-20 animate-pulse rounded-full bg-pink-100" />
              <div className="h-6 w-24 animate-pulse rounded-full bg-pink-50" />
            </div>
            <div className="mb-2 h-6 w-3/4 animate-pulse rounded-lg bg-pink-100" />
            <div className="mb-4 h-4 w-1/2 animate-pulse rounded-lg bg-pink-50" />
            <div className="space-y-2">
              <div className="h-3.5 w-full animate-pulse rounded bg-pink-50" />
              <div className="h-3.5 w-5/6 animate-pulse rounded bg-pink-50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
