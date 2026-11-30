import type { DetailKey, MonsterDetails } from '../types/Monster';

const DETAIL_KEYS: DetailKey[] = [
  'hitDice', 'savingThrows', 'skills', 'damageVulnerabilities', 'damageResistances',
  'damageImmunities', 'conditionImmunities', 'senses', 'languages', 'description',
];

// Fronteira de confiança (JSON importado, coluna do banco): só aceita string, o resto vira ''.
export function pickDetails(source: unknown): MonsterDetails {
  const data = (typeof source === 'object' && source !== null ? source : {}) as Record<string, unknown>;
  return Object.fromEntries(
    DETAIL_KEYS.map((k) => [k, typeof data[k] === 'string' ? data[k] : '']),
  ) as MonsterDetails;
}

// Bônus de proficiência pelo nível de desafio (regra do D&D 5e). Aceita "1/2", "1/4" etc.
export function proficiencyBonus(challengeRating: string): number | null {
  const [num, den] = challengeRating.trim().split('/').map(Number);
  const cr = den ? num / den : num;
  if (!Number.isFinite(cr) || cr < 0) return null;
  return Math.max(2, Math.floor((Math.ceil(cr) - 1) / 4) + 2);
}
