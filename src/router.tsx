import { createBrowserRouter } from 'react-router';
import { AppLayout } from './components/layout/AppLayout.js';
import { ChaptersPage } from './pages/ChaptersPage.js';
import { HomePage } from './pages/HomePage.js';
import { LessonPage } from './pages/LessonPage.js';
import { NotFoundPage } from './pages/NotFoundPage.js';
import { QuizPage } from './pages/QuizPage.js';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'bab', element: <ChaptersPage /> },
      { path: 'bab/:slug', element: <LessonPage /> },
      { path: 'bab/:slug/latihan', element: <QuizPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
