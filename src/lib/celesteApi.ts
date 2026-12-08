import fallbackData from '../data/celesteFallback.json';

export type SideType = 'Cara A' | 'Cara B' | 'Cara C' | 'A-Side' | 'B-Side' | 'C-Side';

export interface ChapterSide {
  side: SideType;
  crystalHeartName: string;
  crystalHeartColor: 'Blue' | 'Red' | 'Gold';
  unlockedBy: string;
}

export interface Chapter {
  id: string;
  number: number;
  name: string;
  subtitle: string;
  description: string;
  redStrawberries: number;
  hasCassette: boolean;
  hasBSide: boolean;
  hasCSide: boolean;
  sides: ChapterSide[];
  themeColor: string;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  playable: boolean;
  debutChapterId: string;
  portraitUrl?: string;
  description: string;
  abilities: string[];
  iconicQuote: string;
}

export interface Collectible {
  id: string;
  name: string;
  category: string;
  chapterId: string | null;
  rarity: string;
  description: string;
  unlockRequirement: string;
}

export interface Mechanic {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  introducedChapterId: string;
  description: string;
  inputHint: string;
}

export interface SoundtrackTrack {
  id: string;
  title: string;
  composer: string;
  chapterId: string | null;
  side: SideType | 'Menú' | 'Cinemática' | 'Menu' | 'Cutscene';
  durationSeconds: number;
  bpm: number | null;
  mood: string;
}

export interface CelesteBundle {
  chapters: Chapter[];
  characters: Character[];
  collectibles: Collectible[];
  mechanics: Mechanic[];
  soundtrack: SoundtrackTrack[];
  source: 'api' | 'fallback';
}

const OFFICIAL_PORTRAIT_MAP: Record<string, string> = {
  'char-madeline': 'https://celeste.ink/wiki/Special:FilePath/Madeline_portrait.png',
  'char-badeline': 'https://celeste.ink/wiki/Special:FilePath/Badeline_portrait.png',
  'char-theo': 'https://celeste.ink/wiki/Special:FilePath/Theo_portrait.png',
  'char-granny': 'https://celeste.ink/wiki/Special:FilePath/Granny_portrait.png',
  'char-oshiro': 'https://celeste.ink/wiki/Special:FilePath/Oshiro_portrait.png',
  'char-bird': 'https://celeste.ink/wiki/Special:FilePath/Birdhover.png',
};

const LOCAL_PORTRAIT_MAP: Record<string, string> = {
  'char-madeline': '/images/portraits/madeline.svg',
  'char-badeline': '/images/portraits/badeline.svg',
  'char-theo': '/images/portraits/theo.svg',
  'char-granny': '/images/portraits/granny.svg',
  'char-oshiro': '/images/portraits/oshiro.svg',
  'char-bird': '/images/portraits/bird.svg',
};

const API_BASE = import.meta.env.CELESTE_API_URL ?? 'http://localhost:3000/api/v1';

async function fetchCollection<T>(endpoint: string): Promise<T[] | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${API_BASE}${endpoint}`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T[] };
    return Array.isArray(json.data) ? json.data : null;
  } catch {
    return null;
  }
}

export function getPortraitUrl(character: Character): string {
  return character.portraitUrl ?? OFFICIAL_PORTRAIT_MAP[character.id] ?? '/images/portraits/madeline.svg';
}

export function getFallbackPortraitUrl(character: Character): string {
  return LOCAL_PORTRAIT_MAP[character.id] ?? '/images/portraits/madeline.svg';
}

export async function getCelesteData(): Promise<CelesteBundle> {
  const [chapters, characters, collectibles, mechanics, soundtrack] = await Promise.all([
    fetchCollection<Chapter>('/chapters'),
    fetchCollection<Character>('/characters'),
    fetchCollection<Collectible>('/collectibles'),
    fetchCollection<Mechanic>('/mechanics'),
    fetchCollection<SoundtrackTrack>('/soundtrack'),
  ]);

  const allFromApi = chapters && characters && collectibles && mechanics && soundtrack;

  if (allFromApi) {
    // Usamos el mapa local de retratos si la API no lo incluye aún
    const enrichedChars = characters.map((char) => ({
      ...char,
      portraitUrl: getPortraitUrl(char),
    }));
    return {
      chapters,
      characters: enrichedChars,
      collectibles,
      mechanics,
      soundtrack,
      source: 'api',
    };
  }

  return {
    chapters: fallbackData.chapters as Chapter[],
    characters: fallbackData.characters as Character[],
    collectibles: fallbackData.collectibles as Collectible[],
    mechanics: fallbackData.mechanics as Mechanic[],
    soundtrack: fallbackData.soundtrack as SoundtrackTrack[],
    source: 'fallback',
  };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
