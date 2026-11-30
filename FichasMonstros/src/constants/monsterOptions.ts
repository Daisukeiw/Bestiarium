import type { AbilityKey, MonsterInput } from '@/types/Monster';
import type { ActionKind } from '@/types/MonsterAction';

export const SIZES = ['Miúdo', 'Pequeno', 'Médio', 'Grande', 'Enorme', 'Imenso'];

export const ABILITIES: { key: AbilityKey; label: string }[] = [
  { key: 'str', label: 'FOR' },
  { key: 'dex', label: 'DES' },
  { key: 'con', label: 'CON' },
  { key: 'int', label: 'INT' },
  { key: 'wis', label: 'SAB' },
  { key: 'cha', label: 'CAR' },
];

export const ACTION_KINDS: { kind: ActionKind; label: string }[] = [
  { kind: 'trait', label: 'Traço' },
  { kind: 'action', label: 'Ação' },
  { kind: 'reaction', label: 'Reação' },
  { kind: 'legendary', label: 'Lendária' },
];

export const EMPTY_MONSTER: MonsterInput = {
  name: '',
  type: '',
  size: 'Médio',
  alignment: '',
  challengeRating: '1',
  armorClass: 10,
  hitPoints: 10,
  speed: '9 m',
  abilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
  imagePath: null,
  actions: [],
};
