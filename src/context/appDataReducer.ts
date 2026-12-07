import type { Task } from '../types';
import type { LoadFailure } from '../services/storage/createAppStorage';
import { createDefaultData } from '../services/storage/defaults';
import type {
  AppData,
  AppSettings,
  InAppNotification,
  TaskPatch,
} from '../services/storage/schema';

export type StoreState = {
  status: 'loading' | 'ready' | 'error';
  data: AppData;
  loadError: LoadFailure | null;
  isFirstRun: boolean;
  recovered: boolean; // unreadable data was backed up and the app started clean
};

export type StoreAction =
  | { type: 'load/start' }
  | {
      type: 'load/success';
      data: AppData;
      isFirstRun: boolean;
      recovered: boolean;
    }
  | { type: 'load/failure'; error: LoadFailure }
  | { type: 'recovery/acknowledge' }
  | { type: 'firstRun/complete' }
  | { type: 'task/add'; task: Task }
  | { type: 'task/restore'; task: Task }
  | { type: 'task/update'; id: string; patch: TaskPatch; now: string }
  | { type: 'task/toggle'; id: string; now: string }
  | { type: 'task/delete'; id: string }
  | { type: 'profile/setName'; name: string }
  | { type: 'settings/update'; patch: Partial<AppSettings> }
  | { type: 'notification/add'; notification: InAppNotification }
  | { type: 'notification/markRead'; id: string; now: string }
  | { type: 'notification/markAllRead'; now: string }
  | { type: 'notification/delete'; id: string }
  | { type: 'notification/clearAll' };

export function createInitialState(): StoreState {
  return {
    status: 'loading',
    data: createDefaultData(),
    loadError: null,
    isFirstRun: false,
    recovered: false,
  };
}

const mapTask = (tasks: Task[], id: string, fn: (t: Task) => Task) =>
  tasks.map((t) => (t.id === id ? fn(t) : t));

export function storeReducer(
  state: StoreState,
  action: StoreAction,
): StoreState {
  switch (action.type) {
    case 'load/start':
      return { ...state, status: 'loading', loadError: null };
    case 'load/success':
      // Status and data change together, so nothing can save defaults before real data arrives
      return {
        status: 'ready',
        data: action.data,
        loadError: null,
        isFirstRun: action.isFirstRun,
        recovered: action.recovered,
      };
    case 'load/failure':
      return { ...state, status: 'error', loadError: action.error };
    case 'recovery/acknowledge':
      return { ...state, recovered: false };
    case 'firstRun/complete':
      return { ...state, isFirstRun: false };
  }

  // Everything below changes user data. It is ignored unless data loaded safely.
  if (state.status !== 'ready') return state;
  const { data } = state;

  switch (action.type) {
    case 'task/add':
      return {
        ...state,
        data: { ...data, tasks: [action.task, ...data.tasks] },
      };
    case 'task/restore':
      if (data.tasks.some((t) => t.id === action.task.id)) return state;
      return {
        ...state,
        data: { ...data, tasks: [action.task, ...data.tasks] },
      };
    case 'task/update':
      return {
        ...state,
        data: {
          ...data,
          tasks: mapTask(data.tasks, action.id, (t) => ({
            ...t,
            ...action.patch,
            updatedAt: action.now,
          })),
        },
      };
    case 'task/toggle':
      return {
        ...state,
        data: {
          ...data,
          tasks: mapTask(data.tasks, action.id, (t) => ({
            ...t,
            completedAt: t.completedAt ? undefined : action.now,
            updatedAt: action.now,
          })),
        },
      };
    case 'task/delete':
      return {
        ...state,
        data: { ...data, tasks: data.tasks.filter((t) => t.id !== action.id) },
      };
    case 'profile/setName':
      return {
        ...state,
        data: { ...data, profile: { ...data.profile, name: action.name } },
      };
    case 'settings/update':
      return {
        ...state,
        data: { ...data, settings: { ...data.settings, ...action.patch } },
      };
    case 'notification/add':
      return {
        ...state,
        data: {
          ...data,
          notifications: [action.notification, ...data.notifications],
        },
      };
    case 'notification/markRead':
      return {
        ...state,
        data: {
          ...data,
          notifications: data.notifications.map((n) =>
            n.id === action.id && !n.readAt ? { ...n, readAt: action.now } : n,
          ),
        },
      };
    case 'notification/markAllRead':
      return {
        ...state,
        data: {
          ...data,
          notifications: data.notifications.map((n) =>
            n.readAt ? n : { ...n, readAt: action.now },
          ),
        },
      };
    case 'notification/delete':
      return {
        ...state,
        data: {
          ...data,
          notifications: data.notifications.filter((n) => n.id !== action.id),
        },
      };
    case 'notification/clearAll':
      return { ...state, data: { ...data, notifications: [] } };
  }
}
