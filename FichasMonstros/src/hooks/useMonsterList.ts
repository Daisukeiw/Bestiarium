import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { listMonsters } from '@/storage/monsterRepository';
import type { MonsterSummary } from '@/types/Monster';

export function useMonsterList(owner: string) {
  const [monsters, setMonsters] = useState<MonsterSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Recarrega sempre que a tela volta ao foco (ex.: depois de criar ou excluir uma ficha).
  useFocusEffect(
    useCallback(() => {
      listMonsters(owner)
        .then(setMonsters)
        .finally(() => setLoading(false));
    }, [owner]),
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return monsters;
    return monsters.filter((m) => m.name.toLowerCase().includes(term) || m.type.toLowerCase().includes(term));
  }, [monsters, search]);

  return { monsters: filtered, loading, search, setSearch };
}
