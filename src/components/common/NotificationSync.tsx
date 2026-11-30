import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

import { useAppData } from '@/context/AppDataContext';
import { syncAllTaskReminders } from '@/services/notifications/localNotifications';

/** Keeps OS scheduled reminders and notification taps in sync with app data. */
export default function NotificationSync() {
  const { status, data, addNotification } = useAppData();
  const router = useRouter();
  const addNotificationRef = useRef(addNotification);

  useEffect(() => {
    addNotificationRef.current = addNotification;
  }, [addNotification]);

  useEffect(() => {
    if (status !== 'ready') return;
    void syncAllTaskReminders(data.tasks, data.settings);
  }, [
    status,
    data.tasks,
    data.settings,
  ]);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    const receivedSub = Notifications.addNotificationReceivedListener(
      (notification) => {
        const { title, body, data: payload } = notification.request.content;
        const taskId =
          typeof payload?.taskId === 'string' ? payload.taskId : undefined;
        addNotificationRef.current({
          title: title ?? 'Task Reminder',
          body: body ?? '',
          taskId,
        });
      },
    );

    const responseSub = Notifications.addNotificationResponseReceivedListener(
      () => {
        router.push('/notifications');
      },
    );

    return () => {
      receivedSub.remove();
      responseSub.remove();
    };
  }, [router]);

  return null;
}
