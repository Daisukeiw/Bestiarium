import { File } from 'expo-file-system';
import * as Print from 'expo-print';
import type { Monster } from '@/types/Monster';
import { buildMonsterHtml } from '@/utils/monsterHtml';
import { slugify } from '@/utils/fileNames';
import { getFolder } from './fileService';

async function toDataUri(imagePath: string) {
  const ext = imagePath.split('.').pop()?.toLowerCase();
  const mime = ext === 'png' ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${await new File(imagePath).base64()}`;
}

export async function exportMonsterPdf(owner: string, monster: Monster): Promise<File> {
  const imageDataUri = monster.imagePath ? await toDataUri(monster.imagePath) : undefined;
  // base64: true devolve o PDF em memória. Mover o arquivo temporário do expo-print falha no Expo Go
  // ("Missing 'READ' permission"), porque ele fica no cache do app e não no sandbox do projeto.
  const { base64 } = await Print.printToFileAsync({ html: buildMonsterHtml(monster, imageDataUri), base64: true });
  if (!base64) throw new Error('Não foi possível gerar o PDF.');
  const dest = new File(getFolder(owner, 'pdf'), `${slugify(monster.name)}-${Date.now()}.pdf`);
  dest.create();
  dest.write(base64, { encoding: 'base64' });
  return dest;
}
