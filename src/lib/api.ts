import type { ZodType } from 'zod';
import {
  ApiErrorResponseSchema,
  ChapterDetailResponseSchema,
  ChaptersListResponseSchema,
  CheckQuizResponseSchema,
  VerbsListResponseSchema,
  type ChapterDetailResponse,
  type ChapterSummary,
  type CheckQuizResponse,
  type VerbEntry,
} from '../../shared/schemas.js';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(
  /\/$/,
  ''
);

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function requestJson<T>(
  path: string,
  schema: ZodType<T>,
  init?: RequestInit
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...init?.headers,
      },
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new ApiError(
      0,
      'NETWORK_ERROR',
      'Tidak dapat terhubung ke server. Periksa koneksi internetmu.'
    );
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const parsedError = ApiErrorResponseSchema.safeParse(payload);
    if (parsedError.success) {
      throw new ApiError(
        response.status,
        parsedError.data.error.code,
        parsedError.data.error.message
      );
    }
    throw new ApiError(
      response.status,
      'HTTP_ERROR',
      'Terjadi kesalahan saat memuat data. Silakan coba lagi.'
    );
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    throw new ApiError(
      502,
      'INVALID_RESPONSE',
      'Respons server tidak sesuai format. Silakan coba lagi.'
    );
  }

  return parsed.data;
}

export async function getChapters(
  signal?: AbortSignal
): Promise<ChapterSummary[]> {
  const data = await requestJson('/chapters', ChaptersListResponseSchema, {
    signal,
  });
  return data.chapters;
}

export async function getChapterBySlug(
  slug: string,
  signal?: AbortSignal
): Promise<ChapterDetailResponse> {
  return requestJson(
    `/chapters/${encodeURIComponent(slug)}`,
    ChapterDetailResponseSchema,
    { signal }
  );
}

export async function checkChapterQuiz(
  slug: string,
  answers: Record<string, string>
): Promise<CheckQuizResponse> {
  return requestJson(
    `/chapters/${encodeURIComponent(slug)}/check`,
    CheckQuizResponseSchema,
    {
      method: 'POST',
      body: JSON.stringify({ answers }),
    }
  );
}

export async function getVerbs(signal?: AbortSignal): Promise<VerbEntry[]> {
  const data = await requestJson('/verbs', VerbsListResponseSchema, {
    signal,
  });
  return data.verbs;
}
