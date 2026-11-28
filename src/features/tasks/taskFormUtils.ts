import type { Task } from '../../types';
import { monthShort, pad2, weekdayShort } from '../../utils/statsDateUtils';
import { dateFromKey, hasDueTime, toDateKey } from '../../utils/todoDateUtils';

export const MAX_TITLE_LENGTH = 100;
export const MAX_NOTES_LENGTH = 500;

/** 24-hour time. */
export type TimeValue = { hour: number; minute: number };

/**
 * One reminder per task, set as "minutes before the due time".
 * The plan's default proposal is two reminders (5 minutes before AND at the time), but a task
 * has a single `reminderAt`, so that needs a decision (see Known issues).
 */
export const REMINDER_OPTIONS: {
  key: string;
  label: string;
  minutes: number | null;
}[] = [
  { key: 'none', label: 'None', minutes: null },
  { key: 'at', label: 'At time', minutes: 0 },
  { key: '5', label: '5 min before', minutes: 5 },
  { key: '15', label: '15 min before', minutes: 15 },
  { key: '60', label: '1 hour before', minutes: 60 },
];

export function validateTitle(raw: string): string | null {
  const title = raw.trim();
  if (!title) return 'Please enter a task title.';
  if (title.length > MAX_TITLE_LENGTH)
    return `Keep the title to ${MAX_TITLE_LENGTH} characters or fewer.`;
  return null;
}

export function isValidDateKey(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  return toDateKey(dateFromKey(value)) === value; // rejects 2026-02-31
}

/** Date plus optional time -> ISO. A date with no time is stored at local midnight. */
export function buildDueAt(
  dateKey: string | null,
  time: TimeValue | null,
): string | undefined {
  if (!dateKey) return undefined;
  const d = dateFromKey(dateKey);
  if (time) d.setHours(time.hour, time.minute, 0, 0);
  return d.toISOString();
}

/** A reminder needs a due time. Returns undefined when there is none or no offset is chosen. */
export function buildReminderAt(
  dueAt: string | undefined,
  hasTime: boolean,
  offsetMinutes: number | null,
): string | undefined {
  if (!dueAt || !hasTime || offsetMinutes === null) return undefined;
  return new Date(Date.parse(dueAt) - offsetMinutes * 60_000).toISOString();
}

export function readDue(task: Task): {
  dateKey: string | null;
  time: TimeValue | null;
} {
  if (!task.dueAt) return { dateKey: null, time: null };
  const d = new Date(task.dueAt);
  return {
    dateKey: toDateKey(d),
    time: hasDueTime(task)
      ? { hour: d.getHours(), minute: d.getMinutes() }
      : null,
  };
}

/** Which preset the saved reminder matches. A reminder that matches none reads as "None". */
export function readReminderOffset(task: Task): number | null {
  if (!task.reminderAt || !task.dueAt) return null;
  const diff = Math.round(
    (Date.parse(task.dueAt) - Date.parse(task.reminderAt)) / 60_000,
  );
  return REMINDER_OPTIONS.some((o) => o.minutes === diff) ? diff : null;
}

export function formatDateLabel(dateKey: string): string {
  const d = dateFromKey(dateKey);
  return `${weekdayShort(d)}, ${d.getDate()} ${monthShort(d.getMonth())} ${d.getFullYear()}`;
}

export function formatTimeValue(t: TimeValue): string {
  return `${t.hour % 12 || 12}:${pad2(t.minute)} ${t.hour < 12 ? 'AM' : 'PM'}`;
}
