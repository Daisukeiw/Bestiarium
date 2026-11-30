import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import { LoginForm } from '@/components/LoginForm';

export default function LoginWeb() {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Fichas de Monstros</Text>
        <LoginForm />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.parchment, alignItems: 'center', justifyContent: 'center' },
  card: { width: '100%', maxWidth: 420, padding: 32, backgroundColor: Colors.card, borderRadius: 12, borderWidth: 1, borderColor: Colors.border },
  title: { fontSize: 28, fontWeight: '700', color: Colors.accent, marginBottom: 24, textAlign: 'center' },
});
