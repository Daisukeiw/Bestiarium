import { ScrollView, StyleSheet, Text } from 'react-native';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';

// Tela para o professor conferir a sessão por cookie (login feito na API dele).
export default function Session() {
  const { user } = useAuth();
  // Cookie HttpOnly não aparece em document.cookie (é assim que deve ser): conferir em DevTools > Application > Cookies.
  const visibleCookies = typeof document !== 'undefined' ? document.cookie : '';

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Sessão</Text>
      <Text style={styles.line}>Usuário logado: <Text style={styles.bold}>{user}</Text></Text>
      <Text style={styles.line}>Cookies visíveis ao JavaScript: <Text style={styles.bold}>{visibleCookies || '(nenhum — normal se for HttpOnly)'}</Text></Text>
      <Text style={styles.hint}>
        Para ver o cookie de sessão: DevTools (F12) → Application → Cookies → domínio da API.
        O apiClient usa withCredentials, então o navegador guarda e reenvia o cookie.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.parchment },
  content: { padding: 24, maxWidth: 720, width: '100%', alignSelf: 'center' },
  title: { fontSize: 26, fontWeight: '700', color: Colors.accent, marginBottom: 16 },
  line: { color: Colors.ink, marginBottom: 8 },
  bold: { fontWeight: '700' },
  hint: { color: Colors.muted, marginTop: 16 },
});
