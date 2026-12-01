import { useQuery } from '@tanstack/react-query';
import { getVerbs } from '../lib/api.js';

const FIVE_MINUTES_MS = 5 * 60 * 1000;

export function useVerbs() {
  return useQuery({
    queryKey: ['verbs'] as const,
    queryFn: ({ signal }) => getVerbs(signal),
    staleTime: FIVE_MINUTES_MS,
    retry: 1,
  });
}
