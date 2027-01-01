import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { env } from './config/env.js';

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN }));
app.use(express.json({ limit: '100kb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));

app.get('/api/health', (_request, response) => response.status(200).json({ status: 'ok' }));

app.use('/api', (_request, response) =>
  response.status(404).json({ error: 'API endpoint not found' }),
);

const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  void _next;
  console.error(error);
  response.status(500).json({ error: 'Internal server error' });
};

app.use(errorHandler);
