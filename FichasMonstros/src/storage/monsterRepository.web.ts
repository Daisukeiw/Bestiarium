// Versão web do repositório (o Metro escolhe este arquivo no navegador): mesma API, guardada no localStorage.
// shortcut: localStorage tem ~5 MB por site e as imagens entram em base64; trocar por IndexedDB se faltar espaço.
import type { Monster, MonsterInput, MonsterSummary } from '@/types/Monster';

const key = (owner: string) => `@Monsters:${owner}`;

function load(owner: string): Monster[] {
  try {
    return JSON.parse(localStorage.getItem(key(owner)) ?? '[]');
  } catch {
    return [];
  }
}

function store(owner: string, monsters: Monster[]) {
  try {
    localStorage.setItem(key(owner), JSON.stringify(monsters));
  } catch {
    throw new Error('Sem espaço no navegador para salvar. Tente uma imagem menor.');
  }
}

export async function listMonsters(owner: string): Promise<MonsterSummary[]> {
  return load(owner)
    .map(({ actions: _actions, ...summary }) => summary)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getMonster(owner: string, id: number): Promise<Monster | null> {
  return load(owner).find((m) => m.id === id) ?? null;
}

export async function saveMonster(owner: string, input: MonsterInput, id?: number): Promise<number> {
  const monsters = load(owner);
  if (id) {
    const index = monsters.findIndex((m) => m.id === id);
    if (index < 0) throw new Error('Ficha não encontrada para este usuário.');
    monsters[index] = { ...monsters[index], ...input };
  } else {
    id = Math.max(0, ...monsters.map((m) => m.id)) + 1;
    monsters.push({ ...input, id, owner, createdAt: new Date().toISOString() });
  }
  store(owner, monsters);
  return id;
}

export async function deleteMonster(owner: string, id: number): Promise<void> {
  store(owner, load(owner).filter((m) => m.id !== id));
}
