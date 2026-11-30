import { router, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MonsterSheet } from '@/components/MonsterSheet';
import { showAlert } from '@/components/alert/showAlert';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useMonster } from '@/hooks/useMonster';
import { exportMonsterJson, shareFile } from '@/services/fileService';
import { exportMonsterPdf } from '@/services/pdfService';
import { deleteMonster } from '@/storage/monsterRepository';

export default function MonsterDetails() {
  const { user } = useAuth();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { monster, loading } = useMonster(user!, Number(id));

  if (!monster) return <Text style={styles.empty}>{loading ? 'Carregando…' : 'Ficha não encontrada.'}</Text>;

  const run = async (task: () => Promise<void>) => {
    try {
      await task();
    } catch (e) {
      showAlert('Erro', e instanceof Error ? e.message : undefined);
    }
  };

  const confirmDelete = () =>
    Alert.alert('Excluir ficha', `Excluir "${monster.name}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deleteMonster(user!, monster.id);
          router.back();
        },
      },
    ]);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <MonsterSheet monster={monster} />

      <View style={{ marginTop: 20 }}>
        <PrimaryButton title="Exportar PDF" onPress={() => run(async () => shareFile((await exportMonsterPdf(user!, monster)).uri))} />
        <PrimaryButton title="Exportar JSON" variant="outline" onPress={() => run(() => shareFile(exportMonsterJson(user!, monster).uri))} />
        <PrimaryButton title="Editar" variant="outline" onPress={() => router.push({ pathname: '/monster-form', params: { id: String(monster.id) } })} />
        <PrimaryButton title="Excluir" variant="danger" onPress={confirmDelete} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16 },
  empty: { color: Colors.muted, textAlign: 'center', marginTop: 40 },
});
