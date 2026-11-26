import type { Task } from '../types';

// TEMPORARY mock history for the Stats screen (about 5 months).
// Delete this file when the storage feature lands.
//
// The numbers are NOT typed in. This builds tasks, and the Stats screen calculates
// every figure from them, the same way it will from real stored tasks.

const NOW = new Date().toISOString();

function isoAt(dayOffset: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

// Small seeded random generator, so the mock looks the same on every launch
function makeRng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TITLES = [
  'Review pull request',
  'Study React Native',
  'Workout at gym',
  'Read a chapter',
  'Plan tomorrow',
  'Reply to emails',
  'Practice DSA',
  'Clean the desk',
];

function buildMockHistory(): Task[] {
  const rand = makeRng(42);
  const tasks: Task[] = [];

  for (let offset = -150; offset <= 1; offset += 1) {
    const count = 2 + Math.floor(rand() * 4); // 2 to 5 tasks a day
    const restDay = rand() < 0.15; // about one day in seven, nothing gets done

    // Shape the history so streaks have clear gaps
    const noneDone = offset === -9 || offset === -19 || offset === -41;
    const forceFirstDone =
      (offset >= -8 && offset <= -1) || (offset >= -40 && offset <= -20);

    for (let k = 0; k < count; k += 1) {
      const dueAt = isoAt(offset, 8 + k * 2);
      let done: boolean;
      if (offset > 0)
        done = false; // tomorrow: not done yet
      else if (offset === 0)
        done = k === 0; // today: one done so far
      else if (noneDone || (restDay && !forceFirstDone)) done = false;
      else if (forceFirstDone && k === 0) done = true;
      else done = rand() < 0.7;

      tasks.push({
        id: `s-${offset}-${k}`,
        title: TITLES[(offset + 150 + k) % TITLES.length],
        dueAt,
        completedAt: done ? dueAt : undefined,
        createdAt: isoAt(offset - 1, 20),
        updatedAt: NOW,
      });
    }
  }
  return tasks;
}

export const MOCK_STATS_TASKS: Task[] = buildMockHistory();

/** Use this in useStatsData to preview the empty state. */
export const MOCK_STATS_TASKS_EMPTY: Task[] = [];
