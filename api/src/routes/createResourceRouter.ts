import crypto from 'node:crypto';
import { Request, Response, Router } from 'express';
import { ZodTypeAny } from 'zod';
import { JsonStore } from '../store/database.js';
import { CelesteDatabase } from '../types/celeste.js';

type CollectionKey = keyof CelesteDatabase;

interface ResourceRouterOptions<K extends CollectionKey> {
  store: JsonStore;
  collection: K;
  idPrefix: string;
  createSchema: ZodTypeAny;
  updateSchema: ZodTypeAny;
  searchableFields: Array<keyof CelesteDatabase[K][number]>;
  filterFn?: (
    item: CelesteDatabase[K][number],
    query: Request['query'],
  ) => boolean;
}

export function createResourceRouter<K extends CollectionKey>({
  store,
  collection,
  idPrefix,
  createSchema,
  updateSchema,
  searchableFields,
  filterFn,
}: ResourceRouterOptions<K>): Router {
  const router = Router();

  router.get('/', (req: Request, res: Response) => {
    let items = [...store.getAll(collection)] as Array<CelesteDatabase[K][number]>;

    const search = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';
    if (search) {
      items = items.filter((item) =>
        searchableFields.some((field) => {
          const val = item[field];
          return typeof val === 'string' && val.toLowerCase().includes(search);
        }),
      );
    }

    if (filterFn) {
      items = items.filter((item) => filterFn(item, req.query));
    }

    res.json({
      count: items.length,
      data: items,
    });
  });

  router.get('/:id', (req: Request, res: Response) => {
    const id = String(req.params.id);
    const item = store.getById(collection, id);
    if (!item) {
      res.status(404).json({ error: `${String(collection)} item '${id}' not found.` });
      return;
    }
    res.json({ data: item });
  });

  router.post('/', (req: Request, res: Response) => {
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten(),
      });
      return;
    }

    const payload = parsed.data as Record<string, unknown>;
    const id =
      typeof payload.id === 'string' && payload.id.trim().length > 0
        ? payload.id.trim()
        : `${idPrefix}-${crypto.randomUUID().slice(0, 8)}`;

    if (store.getById(collection, id)) {
      res.status(409).json({ error: `Item with id '${id}' already exists.` });
      return;
    }

    const created = store.create(collection, {
      ...payload,
      id,
    } as CelesteDatabase[K][number]);

    res.status(201).json({ data: created });
  });

  const handleUpdate = (schema: ZodTypeAny) => (req: Request, res: Response) => {
    const id = String(req.params.id);
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten(),
      });
      return;
    }

    const updated = store.update(
      collection,
      id,
      parsed.data as Partial<CelesteDatabase[K][number]>,
    );
    if (!updated) {
      res.status(404).json({ error: `${String(collection)} item '${id}' not found.` });
      return;
    }

    res.json({ data: updated });
  };

  router.patch('/:id', handleUpdate(updateSchema));
  router.put('/:id', handleUpdate(createSchema));

  router.delete('/:id', (req: Request, res: Response) => {
    const id = String(req.params.id);
    const removed = store.remove(collection, id);
    if (!removed) {
      res.status(404).json({ error: `${String(collection)} item '${id}' not found.` });
      return;
    }
    res.status(204).send();
  });

  return router;
}
