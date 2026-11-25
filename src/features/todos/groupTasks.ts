import type { Task } from '../../types';
import { timeOfDay } from '../../utils/todoDateUtils';
import type { TodoSection } from './types';

const dueTime = (t: Task) => (t.dueAt ? Date.parse(t.dueAt) : 0);

/**
 * Groups tasks that have a due time into Morning / Afternoon / Evening.
 * Tasks without a due time are not forced into a time-of-day group.
 */
export function groupTasksByTimeOfDay(tasks: Task[]): TodoSection[] {
  const scheduled = tasks
    .filter((t) => t.dueAt)
    .sort((a, b) => dueTime(a) - dueTime(b));
  const unscheduled = tasks
    .filter((t) => !t.dueAt)
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));

  const sections: TodoSection[] = [
    { key: 'morning', title: 'Morning', data: [] },
    { key: 'afternoon', title: 'Afternoon', data: [] },
    { key: 'evening', title: 'Evening', data: [] },
  ];

  for (const task of scheduled) {
    const bucket = timeOfDay(task.dueAt as string);
    sections.find((s) => s.key === bucket)?.data.push(task);
  }

  sections.push({
    key: 'unscheduled',
    title: 'No time set',
    data: unscheduled,
  });

  return sections.filter((s) => s.data.length > 0);
}
