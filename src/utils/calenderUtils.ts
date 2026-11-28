export const MONTHS_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Monday-first weekday headers, like the rest of the app. */
export const WEEKDAY_HEADERS = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

/**
 * Cells for a month calendar: null for blank cells, then day numbers 1..n.
 * The length is always a multiple of 7. `monthIndex` is 0-based, like Date.
 */
export function buildMonthGrid(
  year: number,
  monthIndex: number,
): (number | null)[] {
  const leading = (new Date(year, monthIndex, 1).getDay() + 6) % 7; // Monday = 0
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < leading; i += 1) cells.push(null);
  for (let d = 1; d <= days; d += 1) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
