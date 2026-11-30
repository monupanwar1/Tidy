import {
  AndroidImportance,
  SchedulableTriggerInputTypes,
  cancelAllScheduledNotificationsAsync,
  cancelScheduledNotificationAsync,
  getPermissionsAsync,
  requestPermissionsAsync,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from 'expo-notifications';
import { Platform } from 'react-native';

import type { AppSettings } from '../storage/schema';
import type { Task } from '../../types';

const REMINDER_CHANNEL_ID = 'reminders';

if (Platform.OS !== 'web') {
  setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

async function ensureAndroidChannel() {
  if (Platform.OS !== 'android') return;
  await setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
    name: 'Task Reminders',
    importance: AndroidImportance.HIGH,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: '#4338ca',
    sound: 'default',
  });
}

export async function ensureNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  await ensureAndroidChannel();
  const { status: existingStatus } = await getPermissionsAsync();
  if (existingStatus === 'granted') return true;
  const { status } = await requestPermissionsAsync();
  return status === 'granted';
}

function taskNotificationId(taskId: string) {
  return `task-${taskId}`;
}

export async function cancelTaskReminder(taskId: string): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    await cancelScheduledNotificationAsync(taskNotificationId(taskId));
  } catch {
    // Ignore if no scheduled notification exists for this task.
  }
}

export async function scheduleTaskReminder(
  task: Task,
  soundEnabled: boolean,
): Promise<void> {
  if (Platform.OS === 'web') return;
  await cancelTaskReminder(task.id);
  if (task.completedAt || !task.reminderAt) return;

  const triggerDate = new Date(task.reminderAt);
  if (Number.isNaN(triggerDate.getTime()) || triggerDate.getTime() <= Date.now()) {
    return;
  }

  await scheduleNotificationAsync({
    identifier: taskNotificationId(task.id),
    content: {
      title: 'Task Reminder',
      body: task.title,
      data: { taskId: task.id },
      sound: soundEnabled ? 'default' : undefined,
    },
    trigger: {
      type: SchedulableTriggerInputTypes.DATE,
      date: triggerDate,
      channelId: Platform.OS === 'android' ? REMINDER_CHANNEL_ID : undefined,
    },
  });
}

export async function syncAllTaskReminders(
  tasks: Task[],
  settings: AppSettings,
): Promise<void> {
  if (Platform.OS === 'web') return;
  if (!settings.notificationsEnabled) {
    await cancelAllScheduledNotificationsAsync();
    return;
  }

  const granted = await ensureNotificationPermissions();
  if (!granted) return;

  for (const task of tasks) {
    await scheduleTaskReminder(task, settings.notificationSoundEnabled);
  }
}

export async function sendTestNotification(
  soundEnabled: boolean,
): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const granted = await ensureNotificationPermissions();
  if (!granted) return false;

  await scheduleNotificationAsync({
    content: {
      title: 'Todo App Reminder',
      body: 'Notifications are active and will appear on your home screen.',
      sound: soundEnabled ? 'default' : undefined,
    },
    trigger: {
      type: SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 2,
      repeats: false,
      channelId: Platform.OS === 'android' ? REMINDER_CHANNEL_ID : undefined,
    },
  });
  return true;
}
