import { Router } from 'express';
import {
  createChapterSchema,
  createCharacterSchema,
  createCollectibleSchema,
  createMechanicSchema,
  createSoundtrackSchema,
  updateChapterSchema,
  updateCharacterSchema,
  updateCollectibleSchema,
  updateMechanicSchema,
  updateSoundtrackSchema,
} from '../schemas/celeste.schemas.js';
import { JsonStore } from '../store/database.js';
import { createResourceRouter } from './createResourceRouter.js';

export function createApiRouter(store: JsonStore): Router {
  const api = Router();

  api.use(
    '/chapters',
    createResourceRouter({
      store,
      collection: 'chapters',
      idPrefix: 'ch',
      createSchema: createChapterSchema,
      updateSchema: updateChapterSchema,
      searchableFields: ['name', 'subtitle', 'description'],
      filterFn: (chapter, query) => {
        if (query.hasBSide !== undefined && String(chapter.hasBSide) !== query.hasBSide) {
          return false;
        }
        if (query.hasCSide !== undefined && String(chapter.hasCSide) !== query.hasCSide) {
          return false;
        }
        return true;
      },
    }),
  );

  api.use(
    '/characters',
    createResourceRouter({
      store,
      collection: 'characters',
      idPrefix: 'char',
      createSchema: createCharacterSchema,
      updateSchema: updateCharacterSchema,
      searchableFields: ['name', 'description', 'iconicQuote'],
      filterFn: (character, query) => {
        if (
          typeof query.role === 'string' &&
          character.role.toLowerCase() !== query.role.toLowerCase()
        ) {
          return false;
        }
        if (query.playable !== undefined && String(character.playable) !== query.playable) {
          return false;
        }
        return true;
      },
    }),
  );

  api.use(
    '/collectibles',
    createResourceRouter({
      store,
      collection: 'collectibles',
      idPrefix: 'col',
      createSchema: createCollectibleSchema,
      updateSchema: updateCollectibleSchema,
      searchableFields: ['name', 'description', 'unlockRequirement'],
      filterFn: (collectible, query) => {
        if (
          typeof query.category === 'string' &&
          collectible.category.toLowerCase() !== query.category.toLowerCase()
        ) {
          return false;
        }
        if (
          typeof query.rarity === 'string' &&
          collectible.rarity.toLowerCase() !== query.rarity.toLowerCase()
        ) {
          return false;
        }
        return true;
      },
    }),
  );

  api.use(
    '/mechanics',
    createResourceRouter({
      store,
      collection: 'mechanics',
      idPrefix: 'mech',
      createSchema: createMechanicSchema,
      updateSchema: updateMechanicSchema,
      searchableFields: ['name', 'description', 'inputHint'],
      filterFn: (mechanic, query) => {
        if (
          typeof query.category === 'string' &&
          mechanic.category.toLowerCase() !== query.category.toLowerCase()
        ) {
          return false;
        }
        if (
          typeof query.difficulty === 'string' &&
          mechanic.difficulty.toLowerCase() !== query.difficulty.toLowerCase()
        ) {
          return false;
        }
        return true;
      },
    }),
  );

  api.use(
    '/soundtrack',
    createResourceRouter({
      store,
      collection: 'soundtrack',
      idPrefix: 'ost',
      createSchema: createSoundtrackSchema,
      updateSchema: updateSoundtrackSchema,
      searchableFields: ['title', 'composer', 'mood'],
      filterFn: (track, query) => {
        if (
          typeof query.chapterId === 'string' &&
          track.chapterId !== query.chapterId
        ) {
          return false;
        }
        if (
          typeof query.side === 'string' &&
          track.side.toLowerCase() !== query.side.toLowerCase()
        ) {
          return false;
        }
        return true;
      },
    }),
  );

  api.post('/reset', (_req, res) => {
    store.reset();
    res.json({
      message: 'Celeste database reset to canonical seed data.',
      stats: store.stats(),
    });
  });

  return api;
}
