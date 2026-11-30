import { Redirect, Slot } from 'expo-router';
import { Platform, View } from 'react-native';
import { WebNav } from '@/components/WebNav';
import { useAuth } from '@/context/AuthContext';

// Telas do site: no celular redireciona para o app.
export default function WebLayout() {
  const { user, loading } = useAuth();
  if (Platform.OS !== 'web') return <Redirect href="/monsters" />;
  if (loading) return null;
  if (!user) return <Redirect href="/login" />;
  return (
    <View style={{ flex: 1 }}>
      <WebNav />
      <Slot />
    </View>
  );
}
