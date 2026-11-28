import type { Category } from '../../types';
import type { AppData } from './schema';

/**
 * First-run starting point. This is NOT demo content: no tasks are created.
 *
 * IMPORTANT: the `icon` keys must match the keys in components/categories/categoryIcons.ts.
 * The ones below are guesses. Copy the real keys from your old mockHome.ts categories.
 */
function createDefaultCategories(now: string): Category[] {
  return [
    {
      id: 'cat-work',
      name: 'Work',
      color: 'work',
      icon: 'briefcase',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'cat-study',
      name: 'Study',
      color: 'study',
      icon: 'book-open',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'cat-health',
      name: 'Health',
      color: 'health',
      icon: 'heart',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'cat-personal',
      name: 'Personal',
      color: 'personal',
      icon: 'user',
      createdAt: now,
      updatedAt: now,
    },
  ];
}

export function createDefaultData(
  now: string = new Date().toISOString(),
): AppData {
  return {
    tasks: [],
    categories: createDefaultCategories(now),
    profile: { name: '' }, // first-run name entry is Feature 3; Profile shows "Add your name"
    notifications: [],
    settings: {
      colorScheme: 'light', // system behavior is still undecided in the plan
      notificationsEnabled: true,
      notificationSoundEnabled: true,
    },
  };
}
