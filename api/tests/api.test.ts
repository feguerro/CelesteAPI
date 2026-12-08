import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { JsonStore } from '../src/store/database.js';

describe('Celeste Mountain API', () => {
  let tempDir: string;
  let dbPath: string;
  let app: ReturnType<typeof createApp>['app'];

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'celeste-api-test-'));
    dbPath = path.join(tempDir, 'celeste.db.json');
    const store = new JsonStore(dbPath);
    app = createApp(store).app;
  });

  afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it('returns health status and seeded collection counts', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.stats).toEqual({
      chapters: 9,
      characters: 6,
      collectibles: 6,
      mechanics: 6,
      soundtrack: 6,
    });
  });

  it('serves OpenAPI JSON and Swagger UI', async () => {
    const specRes = await request(app).get('/openapi.json');
    expect(specRes.status).toBe(200);
    expect(specRes.body.info.title).toBe('Celeste Mountain API');

    const docsRes = await request(app).get('/docs/');
    expect(docsRes.status).toBe(200);
  });

  it('filters chapters by hasBSide and search query', async () => {
    const bSideFalse = await request(app).get('/api/v1/chapters?hasBSide=false');
    expect(bSideFalse.status).toBe(200);
    expect(bSideFalse.body.count).toBe(1);
    expect(bSideFalse.body.data[0].name).toBe('Despedida');

    const searchRes = await request(app).get('/api/v1/chapters?search=espejo');
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.some((c: { id: string }) => c.id === 'ch-5')).toBe(true);
  });

  it('supports full CRUD lifecycle on characters and persists to JSON', async () => {
    const createRes = await request(app)
      .post('/api/v1/characters')
      .send({
        id: 'char-alex',
        name: 'Alex',
        role: 'Ally',
        playable: false,
        debutChapterId: 'ch-1',
        description: 'Theo’s sister, mentioned in phone calls and postcards.',
        abilities: ['Photography Support'],
        iconicQuote: 'You got this, Theo!',
      });
    expect(createRes.status).toBe(201);
    expect(createRes.body.data.id).toBe('char-alex');

    const getRes = await request(app).get('/api/v1/characters/char-alex');
    expect(getRes.status).toBe(200);
    expect(getRes.body.data.name).toBe('Alex');

    const patchRes = await request(app)
      .patch('/api/v1/characters/char-alex')
      .send({ iconicQuote: 'Stay safe on the mountain!' });
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.data.iconicQuote).toBe('Stay safe on the mountain!');

    const deleteRes = await request(app).delete('/api/v1/characters/char-alex');
    expect(deleteRes.status).toBe(204);

    const missingRes = await request(app).get('/api/v1/characters/char-alex');
    expect(missingRes.status).toBe(404);
  });

  it('returns 400 on invalid chapter payload and 409 on duplicate ID', async () => {
    const badRes = await request(app)
      .post('/api/v1/chapters')
      .send({ name: 'Missing fields' });
    expect(badRes.status).toBe(400);

    const dupRes = await request(app)
      .post('/api/v1/characters')
      .send({
        id: 'char-madeline',
        name: 'Duplicate Madeline',
        role: 'Protagonist',
        playable: true,
        debutChapterId: 'ch-1',
        description: 'Test duplicate',
        iconicQuote: 'Test',
      });
    expect(dupRes.status).toBe(409);
  });

  it('resets the database back to canonical seed data', async () => {
    await request(app).delete('/api/v1/mechanics/mech-dash');
    const afterDelete = await request(app).get('/api/v1/mechanics');
    expect(afterDelete.body.count).toBe(5);

    const resetRes = await request(app).post('/api/v1/reset');
    expect(resetRes.status).toBe(200);
    expect(resetRes.body.stats.mechanics).toBe(6);
  });
});
