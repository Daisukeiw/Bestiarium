import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { getMonster } from '@/storage/monsterRepository';
import type { Monster } from '@/types/Monster';

export function useMonster(owner: string, id: number | undefined) {
  const [monster, setMonster] = useState<Monster | null>(null);
  const [loading, setLoading] = useState(id !== undefined);

  // useFocusEffect (e não useEffect): recarrega ao voltar para a tela, ex.: depois de editar a ficha.
  useFocusEffect(
    useCallback(() => {
      if (id === undefined) return;
      getMonster(owner, id)
        .then(setMonster)
        .finally(() => setLoading(false));
    }, [owner, id]),
  );

  return { monster, loading };
}
