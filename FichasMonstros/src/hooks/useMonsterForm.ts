import { useCallback, useMemo, useState } from 'react';
import { EMPTY_MONSTER } from '@/constants/monsterOptions';
import type { AbilityKey, MonsterInput } from '@/types/Monster';
import type { MonsterAction } from '@/types/MonsterAction';

export function useMonsterForm(initial: MonsterInput = EMPTY_MONSTER) {
  const [values, setValues] = useState<MonsterInput>(initial);

  const setField = useCallback(
    <K extends keyof MonsterInput>(field: K, value: MonsterInput[K]) =>
      setValues((prev) => ({ ...prev, [field]: value })),
    [],
  );

  const setAbility = useCallback(
    (key: AbilityKey, value: number) =>
      setValues((prev) => ({ ...prev, abilities: { ...prev.abilities, [key]: value } })),
    [],
  );

  const addAction = useCallback(
    () =>
      setValues((prev) => ({
        ...prev,
        actions: [...prev.actions, { kind: 'action', name: '', description: '' }],
      })),
    [],
  );

  const updateAction = useCallback(
    (index: number, patch: Partial<MonsterAction>) =>
      setValues((prev) => ({
        ...prev,
        actions: prev.actions.map((a, i) => (i === index ? { ...a, ...patch } : a)),
      })),
    [],
  );

  const removeAction = useCallback(
    (index: number) =>
      setValues((prev) => ({ ...prev, actions: prev.actions.filter((_, i) => i !== index) })),
    [],
  );

  // Só o que a tela precisa para habilitar o botão Salvar (campo obrigatório preenchido).
  const isValid = useMemo(() => values.name.trim() !== '' && values.type.trim() !== '', [values.name, values.type]);

  return { values, setValues, setField, setAbility, addAction, updateAction, removeAction, isValid };
}
