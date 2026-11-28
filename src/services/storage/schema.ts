import type { Category, Profile, Task } from '../../types';

/** One key holds everything, so a save is a single all-or-nothing write. */
export const STORAGE_KEY = '@todo-app/data';

/**
 * Bump this when the stored shape changes, and add a step to MIGRATIONS (migrations.ts).
 * v1: tasks, categories, profile, settings
 * v2: adds the in-app notification inbox (notifications)
 */
export const SCHEMA_VERSION = 2;

// Plan data model. Move these into src/types/index.ts when you approve editing that file.
export type AppSettings = {
  colorScheme: 'light' | 'dark' | 'system';
  notificationsEnabled: boolean;
  notificationSoundEnabled: boolean;
};

export type InAppNotification = {
  id: string;
  taskId?: string;
  title: string;
  body: string;
  createdAt: string;
  readAt?: string;
};

export type AppData = {
  tasks: Task[];
  categories: Category[];
  profile: Profile;
  settings: AppSettings;
  notifications: InAppNotification[];
};

export type NewTaskInput = Pick<Task, 'title'> &
  Partial<Pick<Task, 'notes' | 'categoryId' | 'dueAt' | 'reminderAt'>>;

export type TaskPatch = Partial<
  Pick<
    Task,
    'title' | 'notes' | 'categoryId' | 'dueAt' | 'reminderAt' | 'completedAt'
  >
>;

export type NewNotificationInput = Pick<InAppNotification, 'title' | 'body'> &
  Partial<Pick<InAppNotification, 'taskId'>>;
