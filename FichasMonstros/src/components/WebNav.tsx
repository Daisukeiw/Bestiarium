import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';

export function WebNav() {
  const { user, signOut } = useAuth();
  return (
    <View style={styles.bar}>
      <Text style={styles.brand}>Fichas de Monstros</Text>
      {user && (
        <View style={styles.right}>
          <Text style={styles.user}>{user}</Text>
          <Text
            style={styles.logout}
            onPress={async () => {
              await signOut();
              router.replace('/login');
            }}
          >
            Sair
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, paddingVertical: 14, backgroundColor: Colors.accent,
  },
  brand: { color: Colors.accentText, fontWeight: '700', fontSize: 18 },
  right: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  user: { color: Colors.accentText },
  logout: { color: Colors.accentText, fontWeight: '700', textDecorationLine: 'underline' },
});
