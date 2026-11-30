import { Image, StyleSheet, Text, View } from 'react-native';
import { AbilityScoreBlock } from '@/components/AbilityScoreBlock';
import { ABILITIES, ACTION_KINDS, STAT_LINES } from '@/constants/monsterOptions';
import { Colors } from '@/constants/colors';
import type { Monster } from '@/types/Monster';
import { proficiencyBonus } from '@/utils/monsterDetails';

// Bloco de estatísticas da ficha, compartilhado entre a tela do app e a do site.
export function MonsterSheet({ monster }: { monster: Monster }) {
  const bonus = proficiencyBonus(monster.challengeRating);
  const line = (label: string, value: string) =>
    value.trim() !== '' && (
      <Text key={label} style={styles.line}><Text style={styles.bold}>{label}</Text> {value}</Text>
    );

  return (
    <View>
      {monster.imagePath && <Image source={{ uri: monster.imagePath }} style={styles.image} />}
      <Text style={styles.name}>{monster.name}</Text>
      <Text style={styles.sub}>{[`${monster.size} ${monster.type}`, monster.alignment].filter((s) => s.trim()).join(', ')}</Text>

      <View style={styles.rule} />
      {line('Classe de Armadura', String(monster.armorClass))}
      {line('Pontos de Vida', monster.hitDice ? `${monster.hitPoints} (${monster.hitDice})` : String(monster.hitPoints))}
      {line('Deslocamento', monster.speed)}
      <View style={styles.rule} />

      <View style={styles.abilities}>
        {ABILITIES.map(({ key, label }) => (
          <AbilityScoreBlock key={key} label={label} score={monster.abilities[key]} />
        ))}
      </View>

      <View style={styles.rule} />
      {STAT_LINES.map(({ key, label }) => line(label, monster[key]))}
      {line('Nível de Desafio', bonus === null ? monster.challengeRating : `${monster.challengeRating} (proficiência +${bonus})`)}
      <View style={styles.rule} />

      {ACTION_KINDS.map(({ kind, title }) => {
        const items = monster.actions.filter((a) => a.kind === kind);
        if (items.length === 0) return null;
        return (
          <View key={kind}>
            <Text style={styles.section}>{title}</Text>
            {items.map((a, i) => (
              <Text key={i} style={styles.line}><Text style={styles.boldItalic}>{a.name}. </Text>{a.description}</Text>
            ))}
          </View>
        );
      })}

      {monster.description.trim() !== '' && (
        <View>
          <Text style={styles.section}>Descrição</Text>
          <Text style={styles.line}>{monster.description}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 220, borderRadius: 10, marginBottom: 12, resizeMode: 'cover' },
  name: { fontSize: 26, fontWeight: '700', color: Colors.accent },
  sub: { fontStyle: 'italic', color: Colors.muted, marginBottom: 8 },
  rule: { height: 2, backgroundColor: Colors.accent, marginVertical: 8 },
  line: { color: Colors.ink, marginBottom: 4 },
  bold: { fontWeight: '700' },
  boldItalic: { fontWeight: '700', fontStyle: 'italic' },
  abilities: { flexDirection: 'row', gap: 6, marginVertical: 6 },
  section: { color: Colors.accent, fontWeight: '700', fontSize: 18, marginTop: 12, marginBottom: 4, borderBottomWidth: 1, borderBottomColor: Colors.accent },
});
