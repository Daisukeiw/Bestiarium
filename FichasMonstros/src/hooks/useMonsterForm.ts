import { useCallback, useEffect, useMemo, useState } from 'react';
import { EMPTY_MONSTER } from '@/constants/monsterOptions';
import type { AbilityKey, Monster, MonsterInput } from '@/types/Monster';
import type { MonsterAction } from '@/types/MonsterAction';

// monster: ficha carregada para edição; quando chega, preenche o formulário.
export function useMonsterForm(monster?: Monster | null) {
  const [values, setValues] = useState<MonsterInput>(EMPTY_MONSTER);

  useEffect(() => {
    if (monster) {
      const { id: _id, owner: _owner, createdAt: _createdAt, ...input } = monster;
      setValues(input);
    }
  }, [monster]);

  // Sempre cria um objeto novo (nunca altera o anterior): é assim que o React percebe a mudança e redesenha.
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
