import { useMemo, useState } from 'react';

import { MOCK_STATS_TASKS } from '../../data/mockStats';
import type { Task } from '../../types';

import type { StatsRange } from './types';
import { computeStats } from './computeStats';

/**
 * The only data seam for the Stats screen. Stats are read-only and derived.
 * When storage lands, replace the TODO(storage) source and nothing else.
 */
export function useStatsData() {
  // TODO(storage): replace with persisted tasks.
  // To preview the empty state, import MOCK_STATS_TASKS_EMPTY and use it here.
  const tasks: Task[] = MOCK_STATS_TASKS;

  const today = useMemo(() => new Date(), []);
  const [range, setRange] = useState<StatsRange>('week');

  const result = useMemo(
    () => computeStats(tasks, range, today),
    [tasks, range, today],
  );

  return { range, setRange, ...result };
}
