import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { stopAllSpeech } from '../../hooks/useSpeech.js';
import { MobileBottomNav } from './MobileBottomNav.js';
import { Navbar } from './Navbar.js';

export function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    stopAllSpeech();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-900">
      <Navbar />
      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
      <footer className="hidden border-t border-border bg-surface py-6 text-center text-sm text-ink-500 md:block">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          DasarEnglish — Belajar Bahasa Inggris dari dasar secara terstruktur.
        </div>
      </footer>
      <MobileBottomNav />
    </div>
  );
}
