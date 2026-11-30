import { Redirect } from 'expo-router';
import { Platform } from 'react-native';
import { useAuth } from '@/context/AuthContext';

// Decide para onde mandar o usuário: sem sessão vai ao login; com sessão, ao app (celular) ou ao site (web).
export default function Index() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Redirect href="/login" />;
  return <Redirect href={Platform.OS === 'web' ? '/session' : '/monsters'} />;
}
