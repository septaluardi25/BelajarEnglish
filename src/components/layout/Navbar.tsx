import { Link, NavLink } from 'react-router';
import { useProgressStore, type SpeechRate } from '../../store/progressStore.js';
import { Icon } from '../common/Icon.js';

const SPEED_OPTIONS: readonly { rate: SpeechRate; label: string }[] = [
  { rate: 1, label: '1.0x' },
  { rate: 0.75, label: '0.75x' },
];

export function Navbar() {
  const speechRate = useProgressStore((state) => state.speechRate);
  const setSpeechRate = useProgressStore((state) => state.setSpeechRate);

  return (
    <header className="sticky top-0 z-40 border-b border-blue-200 bg-blue-200/95 backdrop-blur-md shadow-[0_4px_16px_rgba(30,58,95,0.08)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:h-16 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
            <Icon name="school" className="text-[20px]" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-tight text-ink-900">
            Learn <span className="text-blue-600">English</span>
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-ink-900 hover:bg-surface/70'
              }`
            }
          >
            Beranda
          </NavLink>
          <NavLink
            to="/bab"
            className={({ isActive }) =>
              `inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-ink-900 hover:bg-surface/70'
              }`
            }
          >
            Daftar Bab
          </NavLink>
          <NavLink
            to="/kamus-verb"
            className={({ isActive }) =>
              `inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-ink-900 hover:bg-surface/70'
              }`
            }
          >
            Kamus Verb
          </NavLink>
        </nav>

        <div
          className="inline-flex items-center gap-1 rounded-full border border-blue-400/50 bg-surface/90 p-1"
          role="group"
          aria-label="Kecepatan suara pelafalan"
        >
          <span className="hidden items-center gap-1 pl-2 pr-1 text-xs font-semibold text-ink-600 sm:inline-flex">
            <Icon name="volume_up" className="text-[16px] text-blue-600" />
            Suara
          </span>
          {SPEED_OPTIONS.map((option) => {
            const active = speechRate === option.rate;
            return (
              <button
                key={option.rate}
                type="button"
                onClick={() => setSpeechRate(option.rate)}
                aria-pressed={active}
                className={`min-h-[32px] rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-ink-600 hover:bg-blue-50'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
