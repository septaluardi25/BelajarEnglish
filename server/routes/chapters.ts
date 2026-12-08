import { Router } from 'express';
import { CheckQuizRequestSchema } from '../../shared/schemas.js';
import {
  getAllChapterSummaries,
  getChapterNavigation,
  getServerChapterBySlug,
} from '../data/chapters/index.js';
import { gradeChapterQuiz, toPublicChapter } from '../utils/grading.js';

const STATIC_CACHE_HEADER = 'public, max-age=300, stale-while-revalidate=3600';

export const chaptersRouter = Router();

chaptersRouter.get('/', (_req, res) => {
  res.setHeader('Cache-Control', STATIC_CACHE_HEADER);
  res.status(200).json({
    chapters: getAllChapterSummaries(),
  });
});

chaptersRouter.get('/:slug', (req, res) => {
  const { slug } = req.params;
  const chapter = getServerChapterBySlug(slug);

  if (!chapter) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(404).json({
      error: {
        code: 'CHAPTER_NOT_FOUND',
        message: 'Bab yang kamu cari tidak ditemukan.',
      },
    });
    return;
  }

  res.setHeader('Cache-Control', STATIC_CACHE_HEADER);
  res.status(200).json({
    chapter: toPublicChapter(chapter),
    navigation: getChapterNavigation(slug),
  });
});

chaptersRouter.post('/:slug/check', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  const { slug } = req.params;
  const chapter = getServerChapterBySlug(slug);

  if (!chapter) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(404).json({
      error: {
        code: 'CHAPTER_NOT_FOUND',
        message: 'Bab yang kamu cari tidak ditemukan.',
      },
    });
    return;
  }

  if (
    !req.body ||
    typeof req.body !== 'object' ||
    Array.isArray(req.body) ||
    Object.keys(req.body as Record<string, unknown>).length > 5
  ) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Format payload tidak valid.',
      },
    });
    return;
  }

  const rawAnswers =
    req.body && typeof req.body === 'object' && !Array.isArray(req.body)
      ? (req.body as { answers?: unknown }).answers
      : undefined;

  if (
    rawAnswers &&
    typeof rawAnswers === 'object' &&
    !Array.isArray(rawAnswers)
  ) {
    const answerKeys = Object.keys(rawAnswers);
    if (answerKeys.length > 20) {
      res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Jumlah jawaban melebihi batas maksimal.',
          details: [
            {
              path: 'answers',
              message: 'Jumlah jawaban melebihi batas maksimal (20).',
            },
          ],
        },
      });
      return;
    }

    if (answerKeys.some((key) => !/^[a-z0-9-]+-q\d+$/.test(key))) {
      res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Format ID soal tidak valid.',
          details: [
            {
              path: 'answers',
              message: 'Terdapat ID soal dengan format tidak valid.',
            },
          ],
        },
      });
      return;
    }
  }

  const parsed = CheckQuizRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Format jawaban tidak valid.',
        details: parsed.error.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      },
    });
    return;
  }

  const result = gradeChapterQuiz(chapter, parsed.data.answers);
  res.status(200).json(result);
});
