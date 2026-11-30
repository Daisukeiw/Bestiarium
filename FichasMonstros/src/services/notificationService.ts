import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Notificação LOCAL (agendada pelo próprio app). Push remoto exigiria development build + FCM.
export function setupNotifications() {
  if (Platform.OS === 'web') return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

// O Android 13+ só mostra o pedido de permissão depois que existe um canal.
// shortcut: o erro é ignorado (setNotificationChannelAsync lança NullPointerException no módulo nativo);
// sem o canal "lembretes" o Expo usa o canal padrão. Rever ao atualizar o expo-notifications.
async function ensureAndroidChannel() {
  if (Platform.OS !== 'android') return;
  try {
    await Notifications.setNotificationChannelAsync('lembretes', {
      name: 'Lembretes de sessão',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  } catch (error) {
    console.log('Canal de notificação não confirmado, usando o padrão:', error);
  }
}

export async function requestNotificationPermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  await ensureAndroidChannel();
  return (await Notifications.requestPermissionsAsync()).granted;
}

export const hasNotificationPermission = async () => (await Notifications.getPermissionsAsync()).granted;

export async function scheduleReminder(date: Date, body: string): Promise<string> {
  await ensureAndroidChannel();
  return Notifications.scheduleNotificationAsync({
    content: { title: 'Sessão de RPG', body },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: 'lembretes' },
  });
}

export const cancelReminder = (id: string) => Notifications.cancelScheduledNotificationAsync(id);

export const listReminders = () => Notifications.getAllScheduledNotificationsAsync();
