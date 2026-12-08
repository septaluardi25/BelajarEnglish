import { useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useIsDesktop } from '../../hooks/useMediaQuery.js';
import { stopAllSpeech } from '../../hooks/useSpeech.js';
import { MobileBottomNav } from './MobileBottomNav.js';
import { Navbar } from './Navbar.js';

function scrollToTopImmediately(): void {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function AppLayout() {
  const { pathname, search, key } = useLocation();
  const isDesktop = useIsDesktop();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    stopAllSpeech();
    scrollToTopImmediately();
    const rafId = window.requestAnimationFrame(scrollToTopImmediately);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname, search, key]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-900">
      <Navbar />
      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
      <footer className="hidden border-t border-border bg-surface py-6 text-center text-sm text-ink-500 md:block">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          Learn English — Belajar Bahasa Inggris dari dasar secara terstruktur.
        </div>
      </footer>
      {!isDesktop ? <MobileBottomNav /> : null}
    </div>
  );
}
