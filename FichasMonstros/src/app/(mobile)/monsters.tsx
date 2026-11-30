import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { MonsterCard } from '@/components/MonsterCard';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useMonsterList } from '@/hooks/useMonsterList';

export default function Monsters() {
  const { user, signOut } = useAuth();
  const { monsters, loading, search, setSearch } = useMonsterList(user!);

  return (
    <View style={styles.screen}>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar por nome ou tipo"
        placeholderTextColor={Colors.muted}
        style={styles.search}
      />
      <FlatList
        data={monsters}
        keyExtractor={(m) => String(m.id)}
        renderItem={({ item }) => (
          <MonsterCard monster={item} onPress={() => router.push({ pathname: '/monster-details', params: { id: String(item.id) } })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>{loading ? 'Carregando…' : 'Nenhuma ficha ainda.'}</Text>}
        style={{ flex: 1 }}
      />
      <PrimaryButton title="Nova ficha" onPress={() => router.push('/monster-form')} />
      <View style={styles.row}>
        <View style={{ flex: 1 }}><PrimaryButton title="Arquivos" variant="outline" onPress={() => router.push('/files')} /></View>
        <View style={{ flex: 1 }}><PrimaryButton title="Lembretes" variant="outline" onPress={() => router.push('/reminders')} /></View>
      </View>
      <PrimaryButton
        title="Sair"
        variant="outline"
        onPress={async () => {
          await signOut();
          router.replace('/login');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  search: {
    backgroundColor: Colors.card, borderColor: Colors.border, borderWidth: 1,
    borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 12, color: Colors.ink,
  },
  empty: { color: Colors.muted, textAlign: 'center', marginTop: 40 },
  row: { flexDirection: 'row', gap: 10 },
});
