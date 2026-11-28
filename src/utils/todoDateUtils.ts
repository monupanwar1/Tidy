import type { Task } from '../types';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening';

export type DateStripDay = {
  key: string; // local date, YYYY-MM-DD
  weekday: string; // "Tue"
  dayOfMonth: number;
  isToday: boolean;
  a11yLabel: string; // "Tuesday, 25 November, today"
};

const pad = (n: number) => String(n).padStart(2, '0');

/** Local-timezone date key, so "today" matches the device clock. */
export function toDateKey(input: Date | string): string {
  const d = typeof input === 'string' ? new Date(input) : input;
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function dateFromKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** A task belongs to its due date. With no due date, it belongs to the day it was created. */
export function taskDateKey(task: Task): string {
  return toDateKey(task.dueAt ?? task.createdAt);
}

export function buildDateStrip(
  today: Date,
  daysBefore = 3,
  daysAfter = 10,
): DateStripDay[] {
  const todayKey = toDateKey(today);
  const days: DateStripDay[] = [];

  for (let offset = -daysBefore; offset <= daysAfter; offset += 1) {
    const d = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + offset,
    );
    const key = toDateKey(d);
    const isToday = key === todayKey;
    const long = d.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });

    days.push({
      key,
      weekday: d.toLocaleDateString('en-GB', { weekday: 'short' }),
      dayOfMonth: d.getDate(),
      isToday,
      a11yLabel: isToday ? `${long}, today` : long,
    });
  }
  return days;
}

export function timeOfDay(iso: string): TimeOfDay {
  const hour = new Date(iso).getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatLongDate(key: string): string {
  return dateFromKey(key).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });
}

/**
 * True when the task has a due TIME. A task with a date but no time is stored at local
 * midnight (00:00:00.000), so exactly midnight means "no time set".
 * The time picker never offers 12:00 AM, so a real time can't collide with it.
 */
export function hasDueTime(task: Task): boolean {
  if (!task.dueAt) return false;
  const d = new Date(task.dueAt);
  return !(
    d.getHours() === 0 &&
    d.getMinutes() === 0 &&
    d.getSeconds() === 0 &&
    d.getMilliseconds() === 0
  );
}

export function isTaskOverdue(task: Task): boolean {
  if (task.completedAt || !task.dueAt) return false;
  // Date-only tasks are overdue once their day has passed
  if (!hasDueTime(task)) return taskDateKey(task) < toDateKey(new Date());
  return Date.parse(task.dueAt) < Date.now();
}
