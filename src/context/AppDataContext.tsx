import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import { AppState } from 'react-native';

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
  addTask: (input: NewTaskInput) => Task | null;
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

  const load = useCallback(async () => {
    scheduler.disable();
    dispatch({ type: 'load/start' });
    const result = await loadAppData();
    if (result.status === 'error') {
      dispatch({
        type: 'load/failure',
        error: { reason: result.reason, message: result.message },
      });
      return; // saving stays off, so stored data can never be overwritten after a failed read
    }
    scheduler.enable();
    dispatch({
      type: 'load/success',
      data: result.data,
      isFirstRun: result.status === 'first-run',
      recovered: result.status === 'recovered',
    });
  }, [scheduler]);

  // Load once when the app opens
  useEffect(() => {
    void load();
  }, [load]);

  // Save after every change (batched)
  useEffect(() => {
    if (state.status === 'ready') scheduler.schedule(state.data);
  }, [state.status, state.data, scheduler]);

  // Save right away when the app goes to the background, so a quick close loses nothing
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

  const addNotification = (input: NewNotificationInput): InAppNotification => {
    const notification: InAppNotification = {
      ...input,
      id: createId(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'notification/add', notification });
    return notification;
  };

  const value: AppDataContextValue = {
    status: state.status,
    data: state.data,
    loadError: state.loadError,
    isFirstRun: state.isFirstRun,
    recovered: state.recovered,
    saveFailed,
    reload: () => void load(),
    acknowledgeRecovery: () => dispatch({ type: 'recovery/acknowledge' }),
    addTask,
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
      dispatch({ type: 'task/toggle', id, now: new Date().toISOString() });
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
  if (!ctx) throw new Error('useAppData must be used inside <AppDataProvider>');
  return ctx;
}
