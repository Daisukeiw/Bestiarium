import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { MonsterSheet } from '@/components/MonsterSheet';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useMonster } from '@/hooks/useMonster';
import { deleteMonster } from '@/storage/monsterRepository';

export default function MonsterDetailsWeb() {
  const { user } = useAuth();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { monster, loading } = useMonster(user!, Number(id));

  if (!monster) return <Text style={styles.empty}>{loading ? 'Carregando…' : 'Ficha não encontrada.'}</Text>;

  const remove = async () => {
    // Alert.alert do React Native não aparece no navegador.
    if (!window.confirm(`Excluir "${monster.name}"?`)) return;
    await deleteMonster(user!, monster.id);
    router.replace('/fichas');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.sheet}>
        <MonsterSheet monster={monster} />
      </View>
      <View style={styles.row}>
        <PrimaryButton title="Editar" onPress={() => router.push({ pathname: '/fichas/editar', params: { id: String(monster.id) } })} />
        <PrimaryButton title="Voltar" variant="outline" onPress={() => router.replace('/fichas')} />
        <PrimaryButton title="Excluir" variant="danger" onPress={remove} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.parchment },
  content: { padding: 24, maxWidth: 720, width: '100%', alignSelf: 'center' },
  sheet: { padding: 20, backgroundColor: Colors.card, borderColor: Colors.border, borderWidth: 1, borderRadius: 12, marginBottom: 16 },
  empty: { color: Colors.muted, textAlign: 'center', marginTop: 40 },
  row: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
});
