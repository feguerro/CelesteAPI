import fs from 'node:fs';
import path from 'node:path';
import { CELESTE_SEED_DATA } from '../data/seed.js';
import { CelesteDatabase } from '../types/celeste.js';

type CollectionKey = keyof CelesteDatabase;

export class JsonStore {
  private readonly filePath: string;
  private db: CelesteDatabase;

  constructor(filePath?: string) {
    this.filePath =
      filePath ?? path.resolve(process.cwd(), 'data', 'celeste.db.json');
    this.db = this.loadOrSeed();
  }

  private cloneSeed(): CelesteDatabase {
    return structuredClone(CELESTE_SEED_DATA);
  }

  private loadOrSeed(): CelesteDatabase {
    if (fs.existsSync(this.filePath)) {
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(raw) as CelesteDatabase;
    }

    const seeded = this.cloneSeed();
    this.persist(seeded);
    return seeded;
  }

  private persist(data: CelesteDatabase = this.db): void {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  public reset(): CelesteDatabase {
    this.db = this.cloneSeed();
    this.persist();
    return this.db;
  }

  public getAll<K extends CollectionKey>(collection: K): CelesteDatabase[K] {
    return this.db[collection];
  }

  public getById<K extends CollectionKey>(
    collection: K,
    id: string,
  ): CelesteDatabase[K][number] | undefined {
    const list = this.db[collection] as Array<{ id: string }>;
    return list.find((item) => item.id === id) as
      | CelesteDatabase[K][number]
      | undefined;
  }

  public create<K extends CollectionKey>(
    collection: K,
    item: CelesteDatabase[K][number],
  ): CelesteDatabase[K][number] {
    const list = this.db[collection] as Array<{ id: string }>;
    list.push(item as { id: string });
    this.persist();
    return item;
  }

  public update<K extends CollectionKey>(
    collection: K,
    id: string,
    patch: Partial<CelesteDatabase[K][number]>,
  ): CelesteDatabase[K][number] | undefined {
    const list = this.db[collection] as Array<{ id: string }>;
    const index = list.findIndex((item) => item.id === id);
    if (index === -1) return undefined;

    const updated = { ...list[index], ...patch, id };
    list[index] = updated;
    this.persist();
    return updated as CelesteDatabase[K][number];
  }

  public remove<K extends CollectionKey>(
    collection: K,
    id: string,
  ): boolean {
    const list = this.db[collection] as Array<{ id: string }>;
    const index = list.findIndex((item) => item.id === id);
    if (index === -1) return false;

    list.splice(index, 1);
    this.persist();
    return true;
  }

  public stats() {
    return {
      chapters: this.db.chapters.length,
      characters: this.db.characters.length,
      collectibles: this.db.collectibles.length,
      mechanics: this.db.mechanics.length,
      soundtrack: this.db.soundtrack.length,
    };
  }
}
