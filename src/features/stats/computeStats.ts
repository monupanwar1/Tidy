import type { Task } from '../../types';
import {
  dayIndex,
  dayOfMonthFromKey,
  monthPrefix,
  pad2,
  monthShort,
  startOfWeekMonday,
  weekdayShort,
} from '../../utils/statsDateUtils';
import { taskDateKey, toDateKey } from '../../utils/todoDateUtils';
import type { ChartBucket, StatsRange, StatsResult } from './types';

/*
 * RULES (one definition of "day" for every number on this screen)
 *
 * - A task belongs to its due date. With no due date it belongs to the day it was created.
 *   This is the same rule the Todos screen uses.
 * - A task is completed when `completedAt` is set.
 * - Tasks on days after today are ignored until their day arrives.
 * - Completion rate = completed tasks / all tasks, for the days in range.
 *   Chart bars show that rate per day (week), per 7-day block (month) or per month (all time).
 * - A "streak day" is a day with at least one completed task.
 *   Current streak = consecutive streak days ending today. If today has none yet, the streak
 *   still counts from yesterday, because today is not over. Best streak = longest run ever.
 *   Streaks always use the full history and do not change with the selected range.
 * - All dates use the device's local timezone.
 */

type DayTotals = { total: number; completed: number };

type BucketDef = {
  key: string;
  label: string;
  isCurrent: boolean;
  isFuture: boolean;
  match: (dayKey: string) => boolean;
};

const rateOf = (completed: number, total: number) =>
  total > 0 ? Math.round((completed / total) * 100) : null;

function aggregateDays(
  tasks: Task[],
  todayKey: string,
): Map<string, DayTotals> {
  const days = new Map<string, DayTotals>();
  for (const task of tasks) {
    const key = taskDateKey(task);
    if (key > todayKey) continue; // future days are not counted yet
    const entry = days.get(key) ?? { total: 0, completed: 0 };
    entry.total += 1;
    if (task.completedAt) entry.completed += 1;
    days.set(key, entry);
  }
  return days;
}

function sumDays(
  days: Map<string, DayTotals>,
  match: (key: string) => boolean,
): DayTotals {
  let total = 0;
  let completed = 0;
  for (const [key, value] of days) {
    if (!match(key)) continue;
    total += value.total;
    completed += value.completed;
  }
  return { total, completed };
}

function weekDefs(today: Date, todayKey: string): BucketDef[] {
  const start = startOfWeekMonday(today);
  const defs: BucketDef[] = [];
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate() + i,
    );
    const key = toDateKey(d);
    defs.push({
      key,
      label: weekdayShort(d),
      isCurrent: key === todayKey,
      isFuture: key > todayKey,
      match: (k) => k === key,
    });
  }
  return defs;
}

/** 7-day blocks: days 1-7, 8-14, 15-21, 22-28, and 29-end. */
function monthDefs(today: Date): BucketDef[] {
  const year = today.getFullYear();
  const month = today.getMonth();
  const lastDay = new Date(year, month + 1, 0).getDate();
  const prefix = monthPrefix(year, month);
  const defs: BucketDef[] = [];

  for (let start = 1, n = 1; start <= lastDay; start += 7, n += 1) {
    const end = Math.min(lastDay, start + 6);
    defs.push({
      key: `${prefix}W${n}`,
      label: `W${n}`,
      isCurrent: today.getDate() >= start && today.getDate() <= end,
      isFuture: start > today.getDate(),
      match: (k) => {
        if (!k.startsWith(prefix)) return false;
        const day = dayOfMonthFromKey(k);
        return day >= start && day <= end;
      },
    });
  }
  return defs;
}

/** One bar per month, up to the last 6 months, starting at the first month with data. */
function allDefs(days: Map<string, DayTotals>, today: Date): BucketDef[] {
  const currentIdx = today.getFullYear() * 12 + today.getMonth();
  let firstIdx = currentIdx;
  for (const key of days.keys()) {
    const idx = Number(key.slice(0, 4)) * 12 + (Number(key.slice(5, 7)) - 1);
    if (idx < firstIdx) firstIdx = idx;
  }
  const startIdx = Math.max(firstIdx, currentIdx - 5);

  const defs: BucketDef[] = [];
  for (let idx = startIdx; idx <= currentIdx; idx += 1) {
    const year = Math.floor(idx / 12);
    const month = idx % 12;
    const prefix = monthPrefix(year, month);
    defs.push({
      key: `${year}-${pad2(month + 1)}`,
      label: monthShort(month),
      isCurrent: idx === currentIdx,
      isFuture: false,
      match: (k) => k.startsWith(prefix),
    });
  }
  return defs;
}

function computeStreaks(days: Map<string, DayTotals>, todayKey: string) {
  const streakDays = new Set<number>();
  for (const [key, value] of days) {
    if (value.completed > 0) streakDays.add(dayIndex(key));
  }

  const sorted = [...streakDays].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let prev: number | null = null;
  for (const idx of sorted) {
    run = prev !== null && idx === prev + 1 ? run + 1 : 1;
    if (run > best) best = run;
    prev = idx;
  }

  const todayIdx = dayIndex(todayKey);
  let cursor = streakDays.has(todayIdx) ? todayIdx : todayIdx - 1;
  let current = 0;
  while (streakDays.has(cursor)) {
    current += 1;
    cursor -= 1;
  }

  return { current, best };
}

const RANGE_PHRASE: Record<StatsRange, string> = {
  week: 'this week',
  month: 'this month',
  all: 'overall',
};

export function computeStats(
  tasks: Task[],
  range: StatsRange,
  today: Date,
): StatsResult {
  const todayKey = toDateKey(today);
  const days = aggregateDays(tasks, todayKey);

  const defs =
    range === 'week'
      ? weekDefs(today, todayKey)
      : range === 'month'
        ? monthDefs(today)
        : allDefs(days, today);

  const buckets: ChartBucket[] = defs.map((def) => {
    const { total, completed } = def.isFuture
      ? { total: 0, completed: 0 }
      : sumDays(days, def.match);
    return {
      key: def.key,
      label: def.label,
      completed,
      total,
      rate: rateOf(completed, total),
      isCurrent: def.isCurrent,
      isFuture: def.isFuture,
    };
  });

  // All time covers the whole history, even though the chart shows the last 6 months
  const totals =
    range === 'all'
      ? sumDays(days, () => true)
      : buckets.reduce(
          (acc, b) => ({
            total: acc.total + b.total,
            completed: acc.completed + b.completed,
          }),
          { total: 0, completed: 0 },
        );

  const everything = sumDays(days, () => true);
  const streaks = computeStreaks(days, todayKey);
  const completedToday = days.get(todayKey)?.completed ?? 0;

  const summary =
    totals.total === 0
      ? `No tasks ${RANGE_PHRASE[range]} yet`
      : `${totals.completed} of ${totals.total} ${totals.total === 1 ? 'task' : 'tasks'} completed ${RANGE_PHRASE[range]}`;

  return {
    buckets,
    completed: totals.completed,
    total: totals.total,
    completionRate: rateOf(totals.completed, totals.total),
    currentStreak: streaks.current,
    bestStreak: streaks.best,
    completedToday,
    hasHistory: everything.total > 0,
    summary,
  };
}
