import { Router } from 'express';
import { ALL_VERBS } from '../data/verbs.js';

const STATIC_CACHE_HEADER = 'public, max-age=300, stale-while-revalidate=3600';

export const verbsRouter = Router();

verbsRouter.get('/', (_req, res) => {
  res.setHeader('Cache-Control', STATIC_CACHE_HEADER);
  res.status(200).json({
    verbs: ALL_VERBS,
  });
});
