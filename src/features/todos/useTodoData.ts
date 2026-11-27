import { useMemo, useState } from 'react';

import { useAppData } from '../../context/AppDataContext';
import type { Category, Task } from '../../types';
import {
  buildDateStrip,
  taskDateKey,
  toDateKey,
} from '../../utils/todoDateUtils';
import { groupTasksByTimeOfDay } from './groupTasks';
import type { TodoCounts, TodoFilter } from './types';

/** The data seam for the Todos screen. Tasks and categories now come from saved storage. */
export function useTodosData() {
  const { data, toggleTask, deleteTask } = useAppData();
  const tasks = data.tasks;
  const categories = data.categories;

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
