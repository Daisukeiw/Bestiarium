import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '@/context/AuthContext';
import { setupNotifications } from '@/services/notificationService';

// Fora do componente: o handler precisa existir antes da primeira notificação chegar, e só uma vez.
setupNotifications();

export default function RootLayout() {
  return (
    // AuthProvider por fora de tudo: qualquer tela pode ler o usuário logado com useAuth().
    <AuthProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </AuthProvider>
  );
}
