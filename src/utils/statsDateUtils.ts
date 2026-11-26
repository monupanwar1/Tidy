export const pad2 = (n: number) => String(n).padStart(2, '0');

/** Whole days since 1970-01-01 for a local YYYY-MM-DD key. Immune to daylight-saving shifts. */
export function dayIndex(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

/** The Monday of the week that contains `date` (weeks start on Monday, like the design). */
export function startOfWeekMonday(date: Date): Date {
  const daysSinceMonday = (date.getDay() + 6) % 7;
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() - daysSinceMonday,
  );
}

/** "2026-11-" for November 2026. `monthIndex` is 0-based, like Date. */
export function monthPrefix(year: number, monthIndex: number): string {
  return `${year}-${pad2(monthIndex + 1)}-`;
}

export function dayOfMonthFromKey(key: string): number {
  return Number(key.slice(8, 10));
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

// Fixed English labels instead of toLocaleDateString, so the chart reads the same on every device
export const weekdayShort = (date: Date) => WEEKDAYS[date.getDay()];
export const monthShort = (monthIndex: number) => MONTHS[monthIndex];
