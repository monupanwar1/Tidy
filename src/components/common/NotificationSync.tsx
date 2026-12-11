import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { useAppData } from '@/context/AppDataContext';
import { syncAllTaskReminders } from '@/services/notifications/localNotifications';

/**
 * Keeps OS scheduled reminders in sync with app data, and routes notification taps
 * to the inbox. Saving inbox entries is AppDataContext's job, so it happens once.
 */
export default function NotificationSync() {
  const { status, data } = useAppData();
  const router = useRouter();

  useEffect(() => {
    if (status !== 'ready') return;
    void syncAllTaskReminders(data.tasks, data.settings);
  }, [status, data.tasks, data.settings]);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    const responseSub = Notifications.addNotificationResponseReceivedListener(
      () => {
        router.push('/notifications');
      },
    );

    return () => {
      responseSub.remove();
    };
  }, [router]);

  return null;
}
