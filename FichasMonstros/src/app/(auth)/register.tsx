import { ScrollView, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/colors';
import { RegisterForm } from '@/components/RegisterForm';

export default function Register() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Criar conta</Text>
      <RegisterForm />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.parchment },
  content: { padding: 24, paddingTop: 80 },
  title: { fontSize: 28, fontWeight: '700', color: Colors.accent, marginBottom: 24, textAlign: 'center' },
});
