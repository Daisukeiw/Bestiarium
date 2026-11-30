import type { Monster, MonsterInput, MonsterSummary } from '@/types/Monster';
import type { MonsterAction } from '@/types/MonsterAction';
import { pickDetails } from '@/utils/monsterDetails';
import { getDb } from './db';

// Formato da linha como vem do SQLite (snake_case); toSummary converte para o tipo usado nas telas.
type Row = {
  id: number; owner: string; name: string; type: string; size: string; alignment: string;
  challenge_rating: string; armor_class: number; hit_points: number; speed: string;
  str: number; dex: number; con: number; int: number; wis: number; cha: number;
  image_path: string | null; created_at: string; details: string;
};

const toSummary = (r: Row): MonsterSummary => ({
  id: r.id, owner: r.owner, name: r.name, type: r.type, size: r.size, alignment: r.alignment,
  challengeRating: r.challenge_rating, armorClass: r.armor_class, hitPoints: r.hit_points,
  speed: r.speed, imagePath: r.image_path, createdAt: r.created_at,
  abilities: { str: r.str, dex: r.dex, con: r.con, int: r.int, wis: r.wis, cha: r.cha },
  ...pickDetails(JSON.parse(r.details)),
});

// Toda consulta filtra por owner: é isso que separa as fichas de cada usuário no mesmo aparelho.
export async function listMonsters(owner: string): Promise<MonsterSummary[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<Row>(
    'SELECT * FROM monsters WHERE owner = ? ORDER BY created_at DESC',
    [owner],
  );
  return rows.map(toSummary);
}

export async function getMonster(owner: string, id: number): Promise<Monster | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<Row>('SELECT * FROM monsters WHERE id = ? AND owner = ?', [id, owner]);
  if (!row) return null;
  const actions = await db.getAllAsync<MonsterAction>(
    'SELECT kind, name, description FROM monster_actions WHERE monster_id = ? ORDER BY id',
    [id],
  );
  return { ...toSummary(row), actions };
}

// Cria (sem id) ou atualiza (com id) e devolve o id da ficha.
export async function saveMonster(owner: string, input: MonsterInput, id?: number): Promise<number> {
  const db = await getDb();
  const a = input.abilities;
  const fields = [
    input.name, input.type, input.size, input.alignment, input.challengeRating,
    input.armorClass, input.hitPoints, input.speed,
    a.str, a.dex, a.con, a.int, a.wis, a.cha, input.imagePath, JSON.stringify(pickDetails(input)),
  ];
  let monsterId = id ?? 0;

  // Transação: ficha e ações são salvas juntas; se algo falhar no meio, nada fica pela metade.
  await db.withTransactionAsync(async () => {
    if (id) {
      const res = await db.runAsync(
        `UPDATE monsters SET name=?, type=?, size=?, alignment=?, challenge_rating=?, armor_class=?,
         hit_points=?, speed=?, str=?, dex=?, con=?, int=?, wis=?, cha=?, image_path=?, details=?
         WHERE id=? AND owner=?`,
        [...fields, id, owner],
      );
      if (res.changes === 0) throw new Error('Ficha não encontrada para este usuário.');
      // Mais simples que comparar ação por ação: apaga as antigas e grava a lista atual do formulário.
      await db.runAsync('DELETE FROM monster_actions WHERE monster_id = ?', [id]);
    } else {
      const res = await db.runAsync(
        `INSERT INTO monsters (name, type, size, alignment, challenge_rating, armor_class, hit_points, speed,
         str, dex, con, int, wis, cha, image_path, details, owner, created_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [...fields, owner, new Date().toISOString()],
      );
      monsterId = res.lastInsertRowId;
    }
    for (const act of input.actions) {
      await db.runAsync(
        'INSERT INTO monster_actions (monster_id, kind, name, description) VALUES (?,?,?,?)',
        [monsterId, act.kind, act.name, act.description],
      );
    }
  });
  return monsterId;
}

export async function deleteMonster(owner: string, id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM monsters WHERE id = ? AND owner = ?', [id, owner]);
}
