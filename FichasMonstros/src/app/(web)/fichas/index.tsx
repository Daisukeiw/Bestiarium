import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { MonsterCard } from '@/components/MonsterCard';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useMonsterList } from '@/hooks/useMonsterList';

export default function MonstersWeb() {
  const { user } = useAuth();
  const { monsters, loading, search, setSearch } = useMonsterList(user!);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Meu bestiário</Text>
        <PrimaryButton title="Nova ficha" onPress={() => router.push('/fichas/editar')} />
      </View>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar por nome ou tipo"
        placeholderTextColor={Colors.muted}
        style={styles.search}
      />
      {monsters.length === 0 && <Text style={styles.empty}>{loading ? 'Carregando…' : 'Nenhuma ficha ainda.'}</Text>}
      <View style={styles.grid}>
        {monsters.map((m) => (
          <View key={m.id} style={styles.cell}>
            <MonsterCard monster={m} onPress={() => router.push({ pathname: '/fichas/[id]', params: { id: String(m.id) } })} />
          </View>
        ))}
      </View>
      <Text style={styles.hint}>As fichas do site ficam salvas neste navegador; as do app ficam no celular.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.parchment },
  content: { padding: 24, maxWidth: 960, width: '100%', alignSelf: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 26, fontWeight: '700', color: Colors.accent },
  search: {
    backgroundColor: Colors.card, borderColor: Colors.border, borderWidth: 1,
    borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 16, color: Colors.ink,
  },
  empty: { color: Colors.muted, textAlign: 'center', marginTop: 40 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  cell: { flexGrow: 1, flexBasis: 280 },
  hint: { color: Colors.muted, marginTop: 16, fontSize: 12 },
});
