import type { NotificationRequest } from 'expo-notifications';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { showAlert } from '@/components/alert/showAlert';
import { PrimaryButton } from '@/components/bestiary/PrimaryButton';
import { Colors } from '@/constants/colors';
import { useNotificationListener } from '@/hooks/useNotificationListener';
import { useNotificationPermission } from '@/hooks/useNotificationPermission';
import { cancelReminder, listReminders, scheduleReminder } from '@/services/notificationService';

export default function Reminders() {
  const { granted, request } = useNotificationPermission();
  const [reminders, setReminders] = useState<NotificationRequest[]>([]);

  const reload = useCallback(() => listReminders().then(setReminders), []);
  useEffect(() => { reload(); }, [reload]);
  useNotificationListener(reload);

  const schedule = async (minutes: number) => {
    if (!granted && !(await request())) {
      showAlert('Permissão negada', 'Ative as notificações nas configurações do aparelho.');
      return;
    }
    await scheduleReminder(new Date(Date.now() + minutes * 60_000), 'Hora de revisar suas fichas de monstros!');
    reload();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.status}>
        Notificações: {granted === null ? '…' : granted ? 'permitidas' : 'ainda não permitidas'}
      </Text>
      <PrimaryButton title="Lembrar em 1 minuto (teste)" onPress={() => schedule(1)} />
      <PrimaryButton title="Lembrar em 1 hora" variant="outline" onPress={() => schedule(60)} />
      <FlatList
        data={reminders}
        keyExtractor={(r) => r.identifier}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum lembrete agendado.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.content.body}</Text>
            <PrimaryButton title="Cancelar" variant="danger" onPress={async () => { await cancelReminder(item.identifier); reload(); }} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  status: { color: Colors.ink, marginBottom: 12 },
  empty: { color: Colors.muted, textAlign: 'center', marginTop: 40 },
  item: { marginBottom: 12, padding: 12, backgroundColor: Colors.card, borderColor: Colors.border, borderWidth: 1, borderRadius: 10 },
  name: { color: Colors.ink, marginBottom: 8 },
});
