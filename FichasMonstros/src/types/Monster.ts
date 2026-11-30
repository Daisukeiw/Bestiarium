import type { MonsterAction } from './MonsterAction';

export type AbilityKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';

export type Monster = {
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
