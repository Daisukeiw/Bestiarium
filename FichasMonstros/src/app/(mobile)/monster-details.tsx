import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AbilityScoreBlock } from '@/components/AbilityScoreBlock';
import { showAlert } from '@/components/alert/showAlert';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { ABILITIES, ACTION_KINDS } from '@/constants/monsterOptions';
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
      {monster.imagePath && <Image source={{ uri: monster.imagePath }} style={styles.image} />}
      <Text style={styles.name}>{monster.name}</Text>
      <Text style={styles.sub}>{monster.size} {monster.type}, {monster.alignment}</Text>

      <Text style={styles.line}><Text style={styles.bold}>Classe de Armadura</Text> {monster.armorClass}</Text>
      <Text style={styles.line}><Text style={styles.bold}>Pontos de Vida</Text> {monster.hitPoints}</Text>
      <Text style={styles.line}><Text style={styles.bold}>Deslocamento</Text> {monster.speed}</Text>
      <Text style={styles.line}><Text style={styles.bold}>Nível de Desafio</Text> {monster.challengeRating}</Text>

      <View style={styles.abilities}>
        {ABILITIES.map(({ key, label }) => (
          <AbilityScoreBlock key={key} label={label} score={monster.abilities[key]} />
        ))}
      </View>

      {ACTION_KINDS.map(({ kind, label }) => {
        const items = monster.actions.filter((a) => a.kind === kind);
        if (items.length === 0) return null;
        return (
          <View key={kind}>
            <Text style={styles.section}>{label}s</Text>
            {items.map((a, i) => (
              <Text key={i} style={styles.line}><Text style={styles.bold}>{a.name}. </Text>{a.description}</Text>
            ))}
          </View>
        );
      })}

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
  image: { width: '100%', height: 220, borderRadius: 10, marginBottom: 12 },
  name: { fontSize: 26, fontWeight: '700', color: Colors.accent },
  sub: { fontStyle: 'italic', color: Colors.muted, marginBottom: 12 },
  line: { color: Colors.ink, marginBottom: 4 },
  bold: { fontWeight: '700' },
  abilities: { flexDirection: 'row', gap: 6, marginVertical: 14 },
  section: { color: Colors.accent, fontWeight: '700', fontSize: 18, marginTop: 12, marginBottom: 4, borderBottomWidth: 1, borderBottomColor: Colors.accent },
});
