import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BarChart } from '../../components/stats/BarChart';
import { RangeTabs } from '../../components/stats/RangeTabs';
import { StatCard } from '../../components/stats/StatCard';
import { StatsEmptyState } from '../../components/stats/StatsEmptyState';
import { StreakBanner } from '../../components/stats/StreakBanner';
import type { StatsRange } from '../../features/stats/types';
import { useStatsData } from '../../features/stats/useStatsData';

const UNIT: Record<StatsRange, string> = {
  week: 'day',
  month: 'week',
  all: 'month',
};

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function StatsScreen() {
  const insets = useSafeAreaInsets();
  const {
    range,
    setRange,
    buckets,
    completionRate,
    currentStreak,
    completedToday,
    hasHistory,
    summary,
  } = useStatsData();

  const bannerText =
    currentStreak > 0
      ? `You’re on a ${plural(currentStreak, 'day')} streak. ${plural(completedToday, 'task')} done today.`
      : 'Complete a task today to start your streak.';

  return (
    <ScrollView
      className='flex-1 bg-canvas'
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingHorizontal: 20,
        paddingBottom: 32,
        gap: 16,
        flexGrow: 1,
      }}
    >
      <Text className='text-2xl font-bold text-ink'>Stats</Text>

      {!hasHistory ? (
        <StatsEmptyState />
      ) : (
        <>
          <RangeTabs value={range} onChange={setRange} />

          <Text className='text-sm text-muted'>{summary}</Text>

          <BarChart buckets={buckets} unit={UNIT[range]} />

          <View className='flex-row gap-3'>
            <StatCard
              value={completionRate === null ? '—' : `${completionRate}%`}
              label='Completion rate'
            />
            <StatCard
              value={String(currentStreak)}
              label='Day streak'
            />
          </View>

          <StreakBanner text={bannerText} />
        </>
      )}
    </ScrollView>
  );
}
