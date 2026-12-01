import { useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  ApiError,
  checkChapterQuiz,
  getChapterBySlug,
  getChapters,
} from '../lib/api.js';
import { useProgressStore } from '../store/progressStore.js';

const FIVE_MINUTES_MS = 5 * 60 * 1000;

export function useChapters() {
  return useQuery({
    queryKey: ['chapters'] as const,
    queryFn: ({ signal }) => getChapters(signal),
    staleTime: FIVE_MINUTES_MS,
    retry: 1,
  });
}

export function useChapter(slug: string | undefined) {
  return useQuery({
    queryKey: ['chapter', slug] as const,
    queryFn: ({ signal }) => {
      if (!slug) {
        throw new ApiError(400, 'MISSING_SLUG', 'Slug bab tidak ditemukan.');
      }
      return getChapterBySlug(slug, signal);
    },
    enabled: Boolean(slug),
    staleTime: FIVE_MINUTES_MS,
    retry: (failureCount, error) =>
      !(error instanceof ApiError && error.status === 404) && failureCount < 1,
  });
}

export function useCheckQuiz(slug: string) {
  const recordQuizResult = useProgressStore((state) => state.recordQuizResult);

  return useMutation({
    mutationFn: (answers: Record<string, string>) =>
      checkChapterQuiz(slug, answers),
    retry: 0,
    onSuccess: (data) => {
      recordQuizResult(data.chapterSlug, data.score, data.totalQuestions);

      if (data.passed) {
        toast.success(
          `Hebat! Kamu lulus dengan skor ${data.score}/${data.totalQuestions} (${data.percentage}%).`
        );
      } else {
        toast(
          `Skor kamu ${data.score}/${data.totalQuestions} (${data.percentage}%). Pelajari pembahasan lalu coba lagi!`
        );
      }
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Gagal memeriksa jawaban. Silakan coba lagi.'
      );
    },
  });
}
