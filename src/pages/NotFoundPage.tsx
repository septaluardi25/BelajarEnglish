import { Link } from 'react-router';
import { Icon } from '../components/common/Icon.js';

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-3xl border border-pink-200 bg-pink-50 text-pink-600 shadow-xs">
        <Icon name="search_off" className="text-[40px]" />
      </div>
      <span className="mb-3 inline-flex rounded-full border border-pink-200 bg-pink-100 px-3.5 py-1 text-xs font-semibold text-pink-800">
        Error 404
      </span>
      <h1 className="mb-3 text-3xl font-extrabold text-ink-900 sm:text-4xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mb-8 max-w-md text-base text-ink-600">
        Maaf, halaman atau bab yang kamu cari tidak tersedia. Yuk kembali ke
        beranda atau pilih bab dari daftar kurikulum.
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
        >
          <Icon name="home" className="text-[18px]" />
          Kembali ke Beranda
        </Link>
        <Link
          to="/bab"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-pink-200 bg-surface px-6 py-3 text-sm font-semibold text-ink-600 transition-colors hover:border-pink-600 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
        >
          <Icon name="menu_book" className="text-[18px]" />
          Lihat Daftar Bab
        </Link>
      </div>
    </section>
  );
}
