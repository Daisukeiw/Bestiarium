export type ActionKind = 'trait' | 'action' | 'bonus' | 'reaction' | 'legendary';

export type MonsterAction = {
  kind: ActionKind;
  name: string;
  description: string;
};
