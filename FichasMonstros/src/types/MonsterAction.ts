export type ActionKind = 'trait' | 'action' | 'reaction' | 'legendary';

export type MonsterAction = {
  kind: ActionKind;
  name: string;
  description: string;
};
