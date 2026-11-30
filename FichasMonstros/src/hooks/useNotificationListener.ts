import * as Notifications from 'expo-notifications';
import { useEffect, useRef } from 'react';

// Escuta notificações recebidas com o app aberto e remove o listener ao sair da tela.
export function useNotificationListener(onReceive: () => void) {
  const callback = useRef(onReceive);
  callback.current = onReceive;

  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(() => callback.current());
    return () => subscription.remove();
  }, []);
}
