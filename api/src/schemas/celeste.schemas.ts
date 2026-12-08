import { z } from 'zod';

export const sideTypeSchema = z.enum(['Cara A', 'Cara B', 'Cara C', 'A-Side', 'B-Side', 'C-Side']);

export const chapterSideSchema = z.object({
  side: sideTypeSchema,
  crystalHeartName: z.string().min(1),
  crystalHeartColor: z.enum(['Blue', 'Red', 'Gold']),
  unlockedBy: z.string().min(1),
});

export const createChapterSchema = z.object({
  id: z.string().min(1).optional(),
  number: z.number().int().min(0),
  name: z.string().min(1).max(100),
  subtitle: z.string().min(1).max(150),
  description: z.string().min(1),
  redStrawberries: z.number().int().min(0),
  hasCassette: z.boolean(),
  hasBSide: z.boolean(),
  hasCSide: z.boolean(),
  sides: z.array(chapterSideSchema).default([]),
  themeColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Debe ser un color hexadecimal como #4A90E2'),
});

export const updateChapterSchema = createChapterSchema.partial();

export const createCharacterSchema = z.object({
  id: z.string().min(1).optional(),
  name: z.string().min(1).max(80),
  role: z.enum(['Protagonista', 'Antagonista', 'Aliado', 'Mentora', 'NPC', 'Protagonist', 'Antagonist', 'Ally', 'Mentor']),
  playable: z.boolean(),
  debutChapterId: z.string().min(1),
  portraitUrl: z.string().min(1).optional(),
  description: z.string().min(1),
  abilities: z.array(z.string().min(1)).default([]),
  iconicQuote: z.string().min(1),
});

export const updateCharacterSchema = createCharacterSchema.partial();

export const createCollectibleSchema = z.object({
  id: z.string().min(1).optional(),
  name: z.string().min(1).max(100),
  category: z.enum(['Fresa', 'Corazón', 'Casete', 'Especial', 'Strawberry', 'Heart', 'Cassette', 'Special']),
  chapterId: z.string().min(1).nullable().default(null),
  rarity: z.enum(['Común', 'Poco común', 'Rara', 'Legendaria', 'Common', 'Uncommon', 'Rare', 'Legendary']),
  description: z.string().min(1),
  unlockRequirement: z.string().min(1),
});

export const updateCollectibleSchema = createCollectibleSchema.partial();

export const createMechanicSchema = z.object({
  id: z.string().min(1).optional(),
  name: z.string().min(1).max(100),
  category: z.enum(['Básica', 'Entorno', 'Técnica Avanzada', 'Core', 'Environmental', 'Advanced Tech']),
  difficulty: z.enum(['Principiante', 'Intermedio', 'Avanzado', 'Experto', 'Beginner', 'Intermediate', 'Advanced', 'Expert']),
  introducedChapterId: z.string().min(1),
  description: z.string().min(1),
  inputHint: z.string().min(1),
});

export const updateMechanicSchema = createMechanicSchema.partial();

export const createSoundtrackSchema = z.object({
  id: z.string().min(1).optional(),
  title: z.string().min(1).max(120),
  composer: z.string().min(1).default('Lena Raine'),
  chapterId: z.string().min(1).nullable().default(null),
  side: z.enum(['Cara A', 'Cara B', 'Cara C', 'Menú', 'Cinemática', 'A-Side', 'B-Side', 'C-Side', 'Menu', 'Cutscene']),
  durationSeconds: z.number().int().positive(),
  bpm: z.number().int().positive().nullable().default(null),
  mood: z.string().min(1),
});

export const updateSoundtrackSchema = createSoundtrackSchema.partial();
