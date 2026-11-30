import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { showAlert } from '@/components/alert/showAlert';
import { MonsterFormFields } from '@/components/MonsterFormFields';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useMonster } from '@/hooks/useMonster';
import { useMonsterForm } from '@/hooks/useMonsterForm';
import { saveMonster } from '@/storage/monsterRepository';

// Sem parâmetro id = nova ficha; com id = edição (mesma regra da tela do app).
export default function MonsterFormWeb() {
  const { user } = useAuth();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const monsterId = id ? Number(id) : undefined;
  const { monster } = useMonster(user!, monsterId);
  const form = useMonsterForm(monster);

  const save = async () => {
    try {
      const savedId = await saveMonster(user!, form.values, monsterId);
      router.replace({ pathname: '/fichas/[id]', params: { id: String(savedId) } });
    } catch (e) {
      showAlert('Erro ao salvar', e instanceof Error ? e.message : undefined);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{monsterId ? 'Editar ficha' : 'Nova ficha'}</Text>
      <MonsterFormFields
        form={form}
        storeImage={(asset) => (asset.base64 ? `data:${asset.mimeType ?? 'image/jpeg'};base64,${asset.base64}` : asset.uri)}
      />
      <PrimaryButton title="Salvar ficha" disabled={!form.isValid} onPress={save} />
      <PrimaryButton title="Cancelar" variant="outline" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.parchment },
  content: { padding: 24, maxWidth: 720, width: '100%', alignSelf: 'center' },
  title: { fontSize: 26, fontWeight: '700', color: Colors.accent, marginBottom: 12 },
});
