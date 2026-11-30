import { Directory, File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import type { Monster, MonsterInput } from '@/types/Monster';
import { slugify } from '@/utils/fileNames';
import { EMPTY_MONSTER } from '@/constants/monsterOptions';
import { pickDetails } from '@/utils/monsterDetails';

export type Folder = 'imagens' | 'pdf' | 'json';

// monstros/<usuario>/<pasta>: cada usuário tem suas próprias pastas dentro do app.
export function getFolder(owner: string, folder: Folder): Directory {
  const dir = new Directory(Paths.document, 'monstros', owner, folder);
  dir.create({ intermediates: true, idempotent: true });
  return dir;
}

export function saveImage(owner: string, sourceUri: string): string {
  const ext = sourceUri.split('.').pop()?.split('?')[0] || 'jpg';
  const dest = new File(getFolder(owner, 'imagens'), `${Date.now()}.${ext}`);
  new File(sourceUri).copy(dest);
  return dest.uri;
}

export function exportMonsterJson(owner: string, monster: Monster): File {
  const { id, owner: _owner, createdAt, ...input } = monster;
  const file = new File(getFolder(owner, 'json'), `${slugify(monster.name)}-${Date.now()}.json`);
  file.create();
  file.write(JSON.stringify(input, null, 2));
  return file;
}

// Fronteira de confiança: o arquivo vem de fora, então o formato é conferido antes de salvar.
function isMonsterInput(data: any): data is MonsterInput {
  return (
    typeof data?.name === 'string' && data.name.trim() !== '' &&
    typeof data.abilities === 'object' && data.abilities !== null &&
    Array.isArray(data.actions)
  );
}

export async function importMonsterJson(): Promise<MonsterInput | null> {
  const picked = await File.pickFileAsync({ mimeTypes: ['application/json'] });
  if (picked.canceled) return null;
  const data = JSON.parse(await picked.result.text());
  if (!isMonsterInput(data)) throw new Error('Este arquivo não é uma ficha de monstro válida.');
  // Fichas exportadas antes dos campos extras não têm details: completa com os valores vazios.
  return { ...EMPTY_MONSTER, ...data, ...pickDetails(data), imagePath: null }; // o caminho da imagem só vale no aparelho de origem
}

export type StoredFile = { name: string; uri: string; folder: Folder };

export function listStoredFiles(owner: string): StoredFile[] {
  return (['pdf', 'json'] as const).flatMap((folder) =>
    getFolder(owner, folder)
      .list()
      .filter((item): item is File => item instanceof File)
      .map((f) => ({ name: f.name, uri: f.uri, folder })),
  );
}

export const deleteStoredFile = (uri: string) => new File(uri).delete();

export const shareFile = (uri: string) => Sharing.shareAsync(uri);
