export type StatsRange = 'week' | 'month' | 'all';

/** One bar in the chart. */
export type ChartBucket = {
  key: string;
  label: string; // "Mon", "W2", "Nov"
  completed: number;
  total: number;
  rate: number | null; // 0-100, or null when there were no tasks
  isCurrent: boolean; // contains today
  isFuture: boolean; // starts after today
};

export type StatsResult = {
  buckets: ChartBucket[];
  completed: number;
  total: number;
  completionRate: number | null;
  currentStreak: number;
  bestStreak: number;
  completedToday: number;
  hasHistory: boolean; // false = the user has no past or present tasks at all
  summary: string;
};
