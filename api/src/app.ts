import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import { openApiSpec } from './docs/openapi.js';
import { createApiRouter } from './routes/api.js';
import { JsonStore } from './store/database.js';

export function createApp(store?: JsonStore) {
  const dbStore = store ?? new JsonStore();
  const app = express();

  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(cors());
  app.use(express.json());

  app.get('/', (_req, res) => {
    res.json({
      name: 'Celeste Mountain API',
      version: '1.0.0',
      docs: '/docs',
      openApiSpec: '/openapi.json',
      health: '/health',
      endpoints: [
        '/api/v1/chapters',
        '/api/v1/characters',
        '/api/v1/collectibles',
        '/api/v1/mechanics',
        '/api/v1/soundtrack',
        '/api/v1/reset',
      ],
    });
  });

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      stats: dbStore.stats(),
    });
  });

  app.get('/openapi.json', (_req, res) => {
    res.json(openApiSpec);
  });

  app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));
  app.use('/api/v1', createApiRouter(dbStore));

  app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return { app, store: dbStore };
}
