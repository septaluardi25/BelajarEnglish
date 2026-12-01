import { Link } from 'react-router';
import { Icon } from './Icon.js';

export function RouteErrorFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 py-12 text-ink-900">
      <div className="w-full max-w-md rounded-2xl border border-error-border bg-surface p-6 text-center shadow-[0_10px_24px_-6px_rgba(219,39,119,0.14)] sm:p-8">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-error-border bg-error-soft text-error">
          <Icon name="error" className="text-[32px]" />
        </div>
        <h1 className="mb-2 text-2xl font-extrabold text-ink-900">
          Terjadi Gangguan Tak Terduga
        </h1>
        <p className="mb-6 text-sm leading-relaxed text-ink-600 sm:text-base">
          Maaf, halaman mengalami kendala saat ditampilkan. Coba muat ulang
          halaman atau kembali ke beranda.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
          >
            <Icon name="refresh" className="text-[18px]" />
            <span>Muat Ulang</span>
          </button>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-pink-200 bg-surface px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-pink-600 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
          >
            <Icon name="home" className="text-[18px]" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
