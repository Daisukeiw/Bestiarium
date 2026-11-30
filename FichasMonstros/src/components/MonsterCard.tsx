import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import type { MonsterSummary } from '@/types/Monster';

export function MonsterCard({ monster, onPress }: { monster: MonsterSummary; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      {monster.imagePath ? <Image source={{ uri: monster.imagePath }} style={styles.image} /> : <View style={[styles.image, styles.placeholder]} />}
      <View style={styles.info}>
        <Text style={styles.name}>{monster.name}</Text>
        <Text style={styles.sub}>{monster.size} {monster.type}</Text>
        <Text style={styles.sub}>ND {monster.challengeRating} · CA {monster.armorClass} · PV {monster.hitPoints}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', gap: 12, padding: 12, marginBottom: 10,
    backgroundColor: Colors.card, borderColor: Colors.border, borderWidth: 1, borderRadius: 10,
  },
  image: { width: 60, height: 60, borderRadius: 8 },
  placeholder: { backgroundColor: Colors.border },
  info: { flex: 1, justifyContent: 'center' },
  name: { color: Colors.ink, fontWeight: '700', fontSize: 16 },
  sub: { color: Colors.muted, fontSize: 13 },
});
