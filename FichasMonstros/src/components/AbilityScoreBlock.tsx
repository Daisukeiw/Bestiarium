import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import { formatModifier } from '@/utils/abilityModifier';

export function AbilityScoreBlock({ label, score }: { label: string; score: number }) {
  return (
    <View style={styles.block}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.score}>{score}</Text>
      <Text style={styles.mod}>({formatModifier(score)})</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    flex: 1, alignItems: 'center', paddingVertical: 8,
    backgroundColor: Colors.card, borderColor: Colors.border, borderWidth: 1, borderRadius: 8,
  },
  label: { color: Colors.accent, fontWeight: '700', fontSize: 12 },
  score: { color: Colors.ink, fontSize: 18, fontWeight: '700' },
  mod: { color: Colors.muted, fontSize: 12 },
});
