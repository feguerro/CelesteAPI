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
  role: 'Protagonista' | 'Antagonista' | 'Aliado' | 'Mentora' | 'NPC' | 'Protagonist' | 'Antagonist' | 'Ally' | 'Mentor';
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
  category: 'Fresa' | 'Corazón' | 'Casete' | 'Especial' | 'Strawberry' | 'Heart' | 'Cassette' | 'Special';
  chapterId: string | null;
  rarity: 'Común' | 'Poco común' | 'Rara' | 'Legendaria' | 'Common' | 'Uncommon' | 'Rare' | 'Legendary';
  description: string;
  unlockRequirement: string;
}

export interface Mechanic {
  id: string;
  name: string;
  category: 'Básica' | 'Entorno' | 'Técnica Avanzada' | 'Core' | 'Environmental' | 'Advanced Tech';
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado' | 'Experto' | 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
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

export interface CelesteDatabase {
  chapters: Chapter[];
  characters: Character[];
  collectibles: Collectible[];
  mechanics: Mechanic[];
  soundtrack: SoundtrackTrack[];
}
