import { useCallback, useEffect, useState } from 'react';
import { hasNotificationPermission, requestNotificationPermission } from '@/services/notificationService';

export function useNotificationPermission() {
  const [granted, setGranted] = useState<boolean | null>(null);

  useEffect(() => {
    hasNotificationPermission().then(setGranted);
  }, []);

  const request = useCallback(async () => {
    const result = await requestNotificationPermission();
    setGranted(result);
    return result;
  }, []);

  return { granted, request };
}
