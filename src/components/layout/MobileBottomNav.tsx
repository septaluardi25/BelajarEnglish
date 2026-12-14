import { Link, NavLink, useLocation } from 'react-router';
import { useChapters } from '../../hooks/useChapters.js';
import { getRecommendedChapterSlug } from '../../lib/progress.js';
import { useProgressStore } from '../../store/progressStore.js';
import { Icon } from '../common/Icon.js';

export function MobileBottomNav() {
  const { pathname } = useLocation();
  const { data: chapters } = useChapters();
  const lastVisitedSlug = useProgressStore((state) => state.lastVisitedSlug);
  const quizResults = useProgressStore((state) => state.quizResults);

  const recommendedSlug = chapters
    ? getRecommendedChapterSlug(chapters, lastVisitedSlug, quizResults)
    : lastVisitedSlug ?? 'alphabet-greetings';

  const continueTo = recommendedSlug ? `/bab/${recommendedSlug}` : '/bab';
  const isContinueActive =
    recommendedSlug !== null &&
    (pathname === `/bab/${recommendedSlug}` ||
      pathname.startsWith(`/bab/${recommendedSlug}/`));

  return (
    <nav
      aria-label="Navigasi mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface shadow-[0_-4px_16px_rgba(131,24,67,0.08)] md:hidden"
    >
      <div className="grid h-16 grid-cols-4">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors ${
              isActive ? 'text-pink-600' : 'text-ink-500'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`flex h-7 w-12 items-center justify-center rounded-full ${
                  isActive ? 'bg-pink-50' : ''
                }`}
              >
                <Icon name="home" className="text-[22px]" />
              </span>
              <span>Beranda</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/bab"
          end
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors ${
              isActive ? 'text-pink-600' : 'text-ink-500'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`flex h-7 w-12 items-center justify-center rounded-full ${
                  isActive ? 'bg-pink-50' : ''
                }`}
              >
                <Icon name="menu_book" className="text-[22px]" />
              </span>
              <span>Bab</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/kamus-verb"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors ${
              isActive ? 'text-pink-600' : 'text-ink-500'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`flex h-7 w-12 items-center justify-center rounded-full ${
                  isActive ? 'bg-pink-50' : ''
                }`}
              >
                <Icon name="translate" className="text-[22px]" />
              </span>
              <span>Verb</span>
            </>
          )}
        </NavLink>

        <Link
          to={continueTo}
          aria-current={isContinueActive ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors ${
            isContinueActive ? 'text-pink-600' : 'text-ink-500'
          }`}
        >
          <span
            className={`flex h-7 w-12 items-center justify-center rounded-full ${
              isContinueActive ? 'bg-pink-50' : ''
            }`}
          >
            <Icon name="play_circle" className="text-[22px]" />
          </span>
          <span>Lanjut</span>
        </Link>
      </div>
    </nav>
  );
}
