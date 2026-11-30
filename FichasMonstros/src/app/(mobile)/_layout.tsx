import { Redirect, Stack } from 'expo-router';
import { Platform } from 'react-native';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';

// Telas do app: bloqueadas na web e sem sessão.
export default function MobileLayout() {
  const { user, loading } = useAuth();
  if (Platform.OS === 'web') return <Redirect href="/login" />;
  if (loading) return null;
  if (!user) return <Redirect href="/login" />;
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.accent },
        headerTintColor: Colors.accentText,
        contentStyle: { backgroundColor: Colors.parchment },
      }}
    >
      <Stack.Screen name="monsters" options={{ title: 'Meu bestiário' }} />
      <Stack.Screen name="monster-form" options={{ title: 'Ficha' }} />
      <Stack.Screen name="monster-details" options={{ title: 'Ficha do monstro' }} />
      <Stack.Screen name="files" options={{ title: 'Arquivos' }} />
      <Stack.Screen name="reminders" options={{ title: 'Lembretes' }} />
    </Stack>
  );
}
