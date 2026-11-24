import { useCallback, useMemo, useState } from 'react';
import { MOCK_CATEGORIES, MOCK_PROFILE, MOCK_TASKS } from '../../data/mockHome';
import { Category, Task } from '../../types';
import { isSameDay } from '../../utils/dateUtils';

export type CategorySummary = { category: Category; count: number };

const UPCOMING_LIMIT = 3;

/**
 * Everything Home shows is DERIVED from tasks/categories/profile.
 * When AsyncStorage arrives, only the three sources below change.
 */
export function useHomeData() {
  // TODO(storage): replace with persisted state
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const categories = MOCK_CATEGORIES;
  const profile = MOCK_PROFILE;

  const todaysTasks = useMemo(() => {
    const now = new Date();
    return tasks.filter((t) => t.dueAt && isSameDay(new Date(t.dueAt), now));
  }, [tasks]);

  const progress = useMemo(() => {
    const total = todaysTasks.length;
    const done = todaysTasks.filter((t) => t.completedAt).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, percent };
  }, [todaysTasks]);

  const categorySummaries = useMemo<CategorySummary[]>(
    () =>
      categories.map((category) => ({
        category,
        count: todaysTasks.filter((t) => t.categoryId === category.id).length,
      })),
    [categories, todaysTasks],
  );

  const upcoming = useMemo(
    () =>
      todaysTasks
        .filter((t) => !t.completedAt)
        .sort((a, b) => (a.dueAt ?? '').localeCompare(b.dueAt ?? ''))
        .slice(0, UPCOMING_LIMIT),
    [todaysTasks],
  );

  const toggleTask = useCallback((id: string) => {
    const stamp = new Date().toISOString();
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              completedAt: t.completedAt ? undefined : stamp,
              updatedAt: stamp,
            }
          : t,
      ),
    );
  }, []);

  const getCategory = useCallback(
    (id?: string) => categories.find((c) => c.id === id),
    [categories],
  );

  return {
    profile,
    progress,
    categorySummaries,
    upcoming,
    toggleTask,
    getCategory,
    hasUnreadNotifications: true, // TODO(notifications feature)
  };
}
