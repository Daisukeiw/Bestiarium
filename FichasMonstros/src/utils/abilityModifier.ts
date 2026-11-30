// Regra do sistema: modificador = floor((atributo − 10) / 2). Em 9 dá −1, não 0.
export const abilityModifier = (score: number) => Math.floor((score - 10) / 2);

export const formatModifier = (score: number) => {
  const mod = abilityModifier(score);
  return mod >= 0 ? `+${mod}` : `${mod}`;
};
