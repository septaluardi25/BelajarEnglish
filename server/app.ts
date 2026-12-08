import express, {
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import { ALL_CHAPTERS } from './data/chapters/index.js';
import { chaptersRouter } from './routes/chapters.js';
import { verbsRouter } from './routes/verbs.js';

interface ExpressBodyParserError extends Error {
  status?: number;
  type?: string;
}

const app = express();

app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()'
  );
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'"
  );
  next();
});
app.use(express.json({ limit: '50kb' }));

app.get('/api/health', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    status: 'ok',
    chapterCount: ALL_CHAPTERS.length,
  });
});

app.use('/api/chapters', chaptersRouter);
app.use('/api/verbs', verbsRouter);

app.use('/api', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'Endpoint API tidak ditemukan.',
    },
  });
});

app.use(
  (
    err: ExpressBodyParserError,
    _req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    res.setHeader('Cache-Control', 'no-store');
    if (err.type === 'entity.too.large' || err.status === 413) {
      res.status(413).json({
        error: {
          code: 'PAYLOAD_TOO_LARGE',
          message: 'Data yang dikirim terlalu besar.',
        },
      });
      return;
    }

    if (
      err.type === 'entity.parse.failed' ||
      (err instanceof SyntaxError && err.status === 400)
    ) {
      res.status(400).json({
        error: {
          code: 'INVALID_JSON',
          message: 'Body request bukan JSON yang valid.',
        },
      });
      return;
    }

    res.status(500).json({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Terjadi kesalahan pada server. Silakan coba lagi.',
      },
    });
  }
);

export default app;
