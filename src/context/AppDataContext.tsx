import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AppState } from 'react-native';
import * as Notifications from 'expo-notifications';

import type { Task } from '../types';
import type { LoadFailure } from '../services/storage/createAppStorage';
import { loadAppData, saveAppData } from '../services/storage/appStorage';

import type {
  AppData,
  AppSettings,
  InAppNotification,
  NewNotificationInput,
  NewTaskInput,
  TaskPatch,
} from '../services/storage/schema';

import { createId } from '../utils/id';
import { hapticLight, hapticMedium, hapticSuccess } from '../utils/haptics';
import { createInitialState, storeReducer } from './appDataReducer';
import { createSaveScheduler } from '@/services/storage/saveSchedular';

type AppDataContextValue = {
  status: 'loading' | 'ready' | 'error';
  data: AppData;
  loadError: LoadFailure | null;
  isFirstRun: boolean;
  recovered: boolean;
  saveFailed: boolean;
  reload: () => void;
  acknowledgeRecovery: () => void;
  completeFirstRun: (name?: string) => void;
  retrySave: () => void;
  addTask: (input: NewTaskInput) => Task | null;
  restoreTask: (task: Task) => void;
  updateTask: (id: string, patch: TaskPatch) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  setProfileName: (name: string) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  unreadNotificationCount: number;
  addNotification: (input: NewNotificationInput) => InAppNotification;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
  clearNotifications: () => void;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    storeReducer,
    undefined,
    createInitialState,
  );

  const [saveFailed, setSaveFailed] = useState(false);

  const [scheduler] = useState(() =>
    createSaveScheduler(saveAppData, (ok) => setSaveFailed(!ok)),
  );

  // Keep the latest notifications available to notification listeners.
  const notificationsRef = useRef(state.data.notifications);

  // Prevent duplicate processing during the current app session.
  const processedIdsRef = useRef(new Set<string>());

  const load = useCallback(async () => {
    scheduler.disable();
    dispatch({ type: 'load/start' });

    const result = await loadAppData();

    if (result.status === 'error') {
      dispatch({
        type: 'load/failure',
        error: { reason: result.reason, message: result.message },
      });
      return;
    }

    scheduler.enable();

    dispatch({
      type: 'load/success',
      data: result.data,
      isFirstRun: result.status === 'first-run',
      recovered: result.status === 'recovered',
    });
  }, [scheduler]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (state.status === 'ready') {
      scheduler.schedule(state.data);
    }
  }, [state.status, state.data, scheduler]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      if (next !== 'active') void scheduler.flush();
    });

    return () => {
      sub.remove();
      void scheduler.flush();
    };
  }, [scheduler]);

  const addTask = (input: NewTaskInput): Task | null => {
    const title = input.title.trim();
    if (!title) return null;

    const now = new Date().toISOString();

    const task: Task = {
      ...input,
      title,
      id: createId(),
      createdAt: now,
      updatedAt: now,
    };

    dispatch({ type: 'task/add', task });
    return task;
  };

  const addNotification = useCallback(
    (input: NewNotificationInput): InAppNotification => {
      const notification: InAppNotification = {
        ...input,
        id: createId(),
        createdAt: new Date().toISOString(),
      };

      dispatch({ type: 'notification/add', notification });
      return notification;
    },
    [],
  );

  // Keep notification data synchronized with the latest app state.
  useEffect(() => {
    notificationsRef.current = state.data.notifications;
  }, [state.data.notifications]);

  // Listen for task reminders.
  useEffect(() => {
    if (state.status !== 'ready') return;

    const saveTriggeredNotification = (
      notification: Notifications.Notification,
    ) => {
      const { title, body, data } = notification.request.content;
      const taskId = data?.taskId;
      const notificationId = notification.request.identifier;

      // Ignore test notifications and unrelated notifications.
      if (typeof taskId !== 'string') return;

      // Avoid processing the same OS notification twice.
      if (processedIdsRef.current.has(notificationId)) return;

      // One in-app reminder per task.
      const alreadySaved = notificationsRef.current.some(
        (item) => item.taskId === taskId,
      );

      processedIdsRef.current.add(notificationId);

      if (alreadySaved) return;

      const newNotification: NewNotificationInput = {
        taskId,
        title: title || 'Task Reminder',
        body: body || 'Your task reminder has triggered.',
      };

      const saved = {
        ...newNotification,
        id: createId(),
        createdAt: new Date(notification.date).toISOString(),
      };

      notificationsRef.current = [...notificationsRef.current, saved];

      dispatch({
        type: 'notification/add',
        notification: saved,
      });
    };

    // Reminder received while the app is open.
    const receivedListener = Notifications.addNotificationReceivedListener(
      saveTriggeredNotification,
    );

    // User taps a notification.
    const responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        saveTriggeredNotification(response.notification);
      });

    // Recover notifications still displayed in the notification tray.
    void Notifications.getPresentedNotificationsAsync()
      .then((notifications) => {
        notifications.forEach(saveTriggeredNotification);
      })
      .catch((error) => {
        console.error('Could not recover notifications:', error);
      });

    // Recover the notification that opened the app.
    void Notifications.getLastNotificationResponseAsync()
      .then((response) => {
        if (response) {
          saveTriggeredNotification(response.notification);
        }
      })
      .catch((error) => {
        console.error('Could not recover notification response:', error);
      });

    return () => {
      receivedListener.remove();
      responseListener.remove();
    };
  }, [state.status]);

  const value: AppDataContextValue = {
    status: state.status,
    data: state.data,
    loadError: state.loadError,
    isFirstRun: state.isFirstRun,
    recovered: state.recovered,
    saveFailed,

    reload: () => void load(),

    acknowledgeRecovery: () => dispatch({ type: 'recovery/acknowledge' }),

    completeFirstRun: (name) => {
      const trimmed = name?.trim();
      if (trimmed) {
        dispatch({ type: 'profile/setName', name: trimmed });
      }
      dispatch({ type: 'firstRun/complete' });
    },

    retrySave: () => {
      if (state.status !== 'ready') return;
      scheduler.schedule(state.data);
      void scheduler.flush();
    },

    addTask,

    restoreTask: (task) => dispatch({ type: 'task/restore', task }),

    updateTask: (id, patch) =>
      dispatch({
        type: 'task/update',
        id,
        patch,
        now: new Date().toISOString(),
      }),

    toggleTask: (id) => {
      const task = state.data.tasks.find((t) => t.id === id);

      if (task && !task.completedAt) hapticSuccess();
      else hapticLight();

      dispatch({
        type: 'task/toggle',
        id,
        now: new Date().toISOString(),
      });
    },

    deleteTask: (id) => {
      hapticMedium();
      dispatch({ type: 'task/delete', id });
    },

    setProfileName: (name) => dispatch({ type: 'profile/setName', name }),

    updateSettings: (patch) => dispatch({ type: 'settings/update', patch }),

    unreadNotificationCount: state.data.notifications.filter((n) => !n.readAt)
      .length,

    addNotification,

    markNotificationRead: (id) =>
      dispatch({
        type: 'notification/markRead',
        id,
        now: new Date().toISOString(),
      }),

    markAllNotificationsRead: () =>
      dispatch({
        type: 'notification/markAllRead',
        now: new Date().toISOString(),
      }),

    deleteNotification: (id) => dispatch({ type: 'notification/delete', id }),

    clearNotifications: () => dispatch({ type: 'notification/clearAll' }),
  };

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);

  if (!ctx) {
    throw new Error('useAppData must be used inside <AppDataProvider>');
  }

  return ctx;
}
