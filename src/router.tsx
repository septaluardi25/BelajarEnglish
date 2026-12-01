import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router';
import { LoadingState } from './components/common/LoadingState.js';
import { RouteErrorFallback } from './components/common/RouteErrorFallback.js';
import { AppLayout } from './components/layout/AppLayout.js';
import { HomePage } from './pages/HomePage.js';

const ChaptersPage = lazy(() =>
  import('./pages/ChaptersPage.js').then((mod) => ({
    default: mod.ChaptersPage,
  }))
);
const LessonPage = lazy(() =>
  import('./pages/LessonPage.js').then((mod) => ({
    default: mod.LessonPage,
  }))
);
const QuizPage = lazy(() =>
  import('./pages/QuizPage.js').then((mod) => ({
    default: mod.QuizPage,
  }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage.js').then((mod) => ({
    default: mod.NotFoundPage,
  }))
);
const VerbDictionaryPage = lazy(() =>
  import('./pages/VerbDictionaryPage.js').then((mod) => ({
    default: mod.VerbDictionaryPage,
  }))
);

function withSuspense(node: ReactNode, message: string) {
  return <Suspense fallback={<LoadingState message={message} />}>{node}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'bab',
        element: withSuspense(<ChaptersPage />, 'Memuat daftar bab...'),
      },
      {
        path: 'bab/:slug',
        element: withSuspense(<LessonPage />, 'Memuat materi bab...'),
      },
      {
        path: 'bab/:slug/latihan',
        element: withSuspense(<QuizPage />, 'Memuat latihan soal...'),
      },
      {
        path: 'kamus-verb',
        element: withSuspense(
          <VerbDictionaryPage />,
          'Memuat kamus kata kerja...'
        ),
      },
      {
        path: '*',
        element: withSuspense(<NotFoundPage />, 'Memuat halaman...'),
      },
    ],
  },
]);
