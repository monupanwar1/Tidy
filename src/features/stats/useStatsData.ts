import { useMemo, useState } from 'react';

import { useAppData } from '../../context/AppDataContext';
import { computeStats } from './computeStats';
import type { StatsRange } from './types';

/** The data seam for the Stats screen. Stats are read-only and derived from saved tasks. */
export function useStatsData() {
  const { data } = useAppData();
  const tasks = data.tasks;

  const today = useMemo(() => new Date(), []);
  const [range, setRange] = useState<StatsRange>('week');

  const result = useMemo(
    () => computeStats(tasks, range, today),
    [tasks, range, today],
  );

  return { range, setRange, ...result };
}
