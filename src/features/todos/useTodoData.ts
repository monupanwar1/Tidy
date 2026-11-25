import { useMemo, useState } from 'react';

import { MOCK_TODO_CATEGORIES, MOCK_TODO_TASKS } from '../../data/mockTodos';
import type { Category, Task } from '../../types';
import {
  buildDateStrip,
  taskDateKey,
  toDateKey,
} from '../../utils/todoDateUtils';

import type { TodoCounts, TodoFilter } from './types';
import { groupTasksByTimeOfDay } from './groupTasks';

/**
 * The only data seam for the Todos screen.
 * When storage lands, replace the two TODO(storage) sources and nothing else.
 */
export function useTodosData() {
  // TODO(storage): replace with persisted tasks
  const [tasks, setTasks] = useState<Task[]>(MOCK_TODO_TASKS);
  // TODO(storage): replace with persisted categories
  const categories: Category[] = MOCK_TODO_CATEGORIES;

  const days = useMemo(() => buildDateStrip(new Date()), []);
  const [selectedDateKey, setSelectedDateKey] = useState(() =>
    toDateKey(new Date()),
  );
  const [filter, setFilter] = useState<TodoFilter>('all');

  const markedDateKeys = useMemo(
    () => new Set(tasks.map(taskDateKey)),
    [tasks],
  );

  const dayTasks = useMemo(
    () => tasks.filter((t) => taskDateKey(t) === selectedDateKey),
    [tasks, selectedDateKey],
  );

  const counts: TodoCounts = useMemo(() => {
    const done = dayTasks.filter((t) => t.completedAt).length;
    return { all: dayTasks.length, active: dayTasks.length - done, done };
  }, [dayTasks]);

  const sections = useMemo(() => {
    const visible = dayTasks.filter((t) => {
      if (filter === 'active') return !t.completedAt;
      if (filter === 'done') return Boolean(t.completedAt);
      return true;
    });
    return groupTasksByTimeOfDay(visible);
  }, [dayTasks, filter]);

  const getCategory = (task: Task): Category | undefined =>
    categories.find((c) => c.id === task.categoryId);

  const toggleTask = (id: string) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              completedAt: t.completedAt ? undefined : now,
              updatedAt: now,
            }
          : t,
      ),
    );
  };

  const deleteTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  return {
    days,
    selectedDateKey,
    selectDate: setSelectedDateKey,
    markedDateKeys,
    filter,
    setFilter,
    counts,
    sections,
    getCategory,
    toggleTask,
    deleteTask,
  };
}
