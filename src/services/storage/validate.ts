import type { Category, CategoryColor, Profile, Task } from '../../types';
import type { AppData, AppSettings, InAppNotification } from './schema';

const CATEGORY_COLORS: readonly string[] = [
  'work',
  'study',
  'health',
  'personal',
] satisfies CategoryColor[];
const COLOR_SCHEMES: readonly string[] = ['light', 'dark', 'system'];

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string';
const isIso = (v: unknown): v is string =>
  isStr(v) && !Number.isNaN(Date.parse(v));
const optStr = (v: unknown) => v === undefined || isStr(v);
const optIso = (v: unknown) => v === undefined || isIso(v);

function isTask(v: unknown): v is Task {
  return (
    isObj(v) &&
    isStr(v.id) &&
    isStr(v.title) &&
    optStr(v.notes) &&
    optStr(v.categoryId) &&
    optIso(v.dueAt) &&
    optIso(v.reminderAt) &&
    optIso(v.completedAt) &&
    isIso(v.createdAt) &&
    isIso(v.updatedAt)
  );
}

function isCategory(v: unknown): v is Category {
  return (
    isObj(v) &&
    isStr(v.id) &&
    isStr(v.name) &&
    isStr(v.color) &&
    CATEGORY_COLORS.includes(v.color) &&
    isStr(v.icon) &&
    isIso(v.createdAt) &&
    isIso(v.updatedAt)
  );
}

function isNotification(v: unknown): v is InAppNotification {
  return (
    isObj(v) &&
    isStr(v.id) &&
    optStr(v.taskId) &&
    isStr(v.title) &&
    isStr(v.body) &&
    isIso(v.createdAt) &&
    optIso(v.readAt)
  );
}

const isProfile = (v: unknown): v is Profile => isObj(v) && isStr(v.name);

function isSettings(v: unknown): v is AppSettings {
  return (
    isObj(v) &&
    isStr(v.colorScheme) &&
    COLOR_SCHEMES.includes(v.colorScheme) &&
    typeof v.notificationsEnabled === 'boolean' &&
    typeof v.notificationSoundEnabled === 'boolean'
  );
}

/**
 * Strict check of stored data. Returns null if ANYTHING is wrong.
 * We never quietly drop bad items, because that would silently erase the user's data.
 */
export function parseAppData(value: unknown): AppData | null {
  if (!isObj(value)) return null;
  const { tasks, categories, profile, settings, notifications } = value;
  if (!Array.isArray(tasks) || !tasks.every(isTask)) return null;
  if (!Array.isArray(categories) || !categories.every(isCategory)) return null;
  if (!isProfile(profile) || !isSettings(settings)) return null;
  if (!Array.isArray(notifications) || !notifications.every(isNotification))
    return null;
  return { tasks, categories, profile, settings, notifications };
}
