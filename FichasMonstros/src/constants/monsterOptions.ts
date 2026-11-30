import type { AbilityKey, DetailKey, MonsterInput } from '@/types/Monster';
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

// title = cabeçalho da seção na ficha (plural).
export const ACTION_KINDS: { kind: ActionKind; label: string; title: string }[] = [
  { kind: 'trait', label: 'Traço', title: 'Traços' },
  { kind: 'action', label: 'Ação', title: 'Ações' },
  { kind: 'bonus', label: 'Ação bônus', title: 'Ações bônus' },
  { kind: 'reaction', label: 'Reação', title: 'Reações' },
  { kind: 'legendary', label: 'Lendária', title: 'Ações lendárias' },
];

// Linhas do bloco de estatísticas que ficam entre os atributos e o nível de desafio.
export const STAT_LINES: { key: DetailKey; label: string; placeholder: string }[] = [
  { key: 'savingThrows', label: 'Testes de resistência', placeholder: 'Des +5, Sab +3' },
  { key: 'skills', label: 'Perícias', placeholder: 'Furtividade +6, Percepção +4' },
  { key: 'damageVulnerabilities', label: 'Vulnerabilidades a dano', placeholder: 'radiante' },
  { key: 'damageResistances', label: 'Resistências a dano', placeholder: 'frio; contundente de ataques não mágicos' },
  { key: 'damageImmunities', label: 'Imunidades a dano', placeholder: 'fogo, veneno' },
  { key: 'conditionImmunities', label: 'Imunidades a condição', placeholder: 'envenenado, amedrontado' },
  { key: 'senses', label: 'Sentidos', placeholder: 'visão no escuro 18 m, Percepção passiva 14' },
  { key: 'languages', label: 'Idiomas', placeholder: 'Comum, Dracônico' },
];

export const EMPTY_MONSTER: MonsterInput = {
  name: '',
  type: '',
  size: 'Médio',
  alignment: '',
  challengeRating: '1',
  armorClass: 10,
  hitPoints: 10,
  hitDice: '',
  speed: '9 m',
  abilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
  savingThrows: '',
  skills: '',
  damageVulnerabilities: '',
  damageResistances: '',
  damageImmunities: '',
  conditionImmunities: '',
  senses: '',
  languages: '',
  description: '',
  imagePath: null,
  actions: [],
};
