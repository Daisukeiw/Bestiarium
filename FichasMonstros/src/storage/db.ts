import * as SQLite from 'expo-sqlite';

// Guarda a promessa (e não o banco) para que várias telas abrindo ao mesmo tempo usem uma única conexão.
let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

async function open() {
  const db = await SQLite.openDatabaseAsync('fichas.db');
  await db.execAsync(`
    -- WAL: leituras não esperam as escritas. foreign_keys: o SQLite só respeita o ON DELETE CASCADE com isso ligado.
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
    -- Ações em tabela própria (1 ficha : N ações); apagar a ficha apaga as ações junto (CASCADE).
    CREATE TABLE IF NOT EXISTS monster_actions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      monster_id INTEGER NOT NULL REFERENCES monsters(id) ON DELETE CASCADE,
      kind TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL
    );
  `);
  // Migrações: user_version guarda até onde o banco já foi atualizado.
  const { user_version } = (await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version'))!;
  if (user_version < 1) {
    // Campos de texto extras da ficha (sentidos, idiomas, resistências...) num JSON só.
    await db.execAsync(`ALTER TABLE monsters ADD COLUMN details TEXT NOT NULL DEFAULT '{}'; PRAGMA user_version = 1;`);
  }
  return db;
}

export const getDb = () => (dbPromise ??= open());
