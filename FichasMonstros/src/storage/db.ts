import * as SQLite from 'expo-sqlite';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

async function open() {
  const db = await SQLite.openDatabaseAsync('fichas.db');
  // shortcut: sem versionamento de schema (CREATE IF NOT EXISTS), migrar com PRAGMA user_version se as tabelas mudarem.
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS monsters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      owner TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      size TEXT NOT NULL,
      alignment TEXT NOT NULL,
      challenge_rating TEXT NOT NULL,
      armor_class INTEGER NOT NULL,
      hit_points INTEGER NOT NULL,
      speed TEXT NOT NULL,
      str INTEGER NOT NULL, dex INTEGER NOT NULL, con INTEGER NOT NULL,
      int INTEGER NOT NULL, wis INTEGER NOT NULL, cha INTEGER NOT NULL,
      image_path TEXT,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_monsters_owner ON monsters(owner);
    CREATE TABLE IF NOT EXISTS monster_actions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      monster_id INTEGER NOT NULL REFERENCES monsters(id) ON DELETE CASCADE,
      kind TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL
    );
  `);
  return db;
}

export const getDb = () => (dbPromise ??= open());
