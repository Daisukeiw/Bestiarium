import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { showAlert } from '@/components/alert/showAlert';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { deleteStoredFile, importMonsterJson, listStoredFiles, shareFile, type StoredFile } from '@/services/fileService';
import { saveMonster } from '@/storage/monsterRepository';

export default function Files() {
  const { user } = useAuth();
  const [files, setFiles] = useState<StoredFile[]>([]);

  const reload = useCallback(() => setFiles(listStoredFiles(user!)), [user]);
  useFocusEffect(reload);

  const importJson = async () => {
    try {
      const input = await importMonsterJson();
      if (!input) return;
      await saveMonster(user!, input);
      showAlert('Ficha importada', input.name);
    } catch (e) {
      showAlert('Erro ao importar', e instanceof Error ? e.message : undefined);
    }
  };

  return (
    <View style={styles.screen}>
      <PrimaryButton title="Importar ficha (JSON)" onPress={importJson} />
      <FlatList
        data={files}
        keyExtractor={(f) => f.uri}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum arquivo exportado ainda.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.folder.toUpperCase()} · {item.name}</Text>
            <View style={styles.row}>
              <View style={{ flex: 1 }}><PrimaryButton title="Compartilhar" variant="outline" onPress={() => shareFile(item.uri)} /></View>
              <View style={{ flex: 1 }}>
                <PrimaryButton title="Apagar" variant="danger" onPress={() => { deleteStoredFile(item.uri); reload(); }} />
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  empty: { color: Colors.muted, textAlign: 'center', marginTop: 40 },
  item: { marginBottom: 12, padding: 12, backgroundColor: Colors.card, borderColor: Colors.border, borderWidth: 1, borderRadius: 10 },
  name: { color: Colors.ink, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 10 },
});
