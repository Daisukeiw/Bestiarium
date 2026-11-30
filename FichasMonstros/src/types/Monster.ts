import type { MonsterAction } from './MonsterAction';

export type AbilityKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';

// Campos de texto livre do bloco de estatísticas (guardados juntos na coluna details do SQLite).
export type DetailKey =
  | 'hitDice'
  | 'savingThrows'
  | 'skills'
  | 'damageVulnerabilities'
  | 'damageResistances'
  | 'damageImmunities'
  | 'conditionImmunities'
  | 'senses'
  | 'languages'
  | 'description';

export type MonsterDetails = Record<DetailKey, string>;

export type Monster = MonsterDetails & {
  id: number;
  owner: string; // username devolvido pela API do professor
  name: string;
  type: string;
  size: string;
  alignment: string;
  challengeRating: string;
  armorClass: number;
  hitPoints: number;
  speed: string;
  abilities: Record<AbilityKey, number>;
  imagePath: string | null;
  createdAt: string;
  actions: MonsterAction[];
};

// A lista não precisa carregar as ações de cada ficha.
export type MonsterSummary = Omit<Monster, 'actions'>;

// O que o formulário (e o JSON importado) produz.
export type MonsterInput = Omit<Monster, 'id' | 'owner' | 'createdAt'>;
