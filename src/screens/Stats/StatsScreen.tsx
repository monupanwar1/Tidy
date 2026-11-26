import { CircleCheck, Flame } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BarChart } from '../../components/stats/BarChart';
import { RangeTabs } from '../../components/stats/RangeTabs';
import { StatCard } from '../../components/stats/StatCard';
import { StatsEmptyState } from '../../components/stats/StatsEmptyState';
import { StreakBanner } from '../../components/stats/StreakBanner';
import { useStatsData } from '../../features/stats/useStatsData';
import type { StatsRange } from '../../features/stats/types';
import { useColorToken } from '../../hooks/useColorToken';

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
    completed,
    total,
    completionRate,
    currentStreak,
    bestStreak,
    completedToday,
    hasHistory,
    summary,
  } = useStatsData();

  const study = useColorToken('--color-study', '#065f46');
  const personal = useColorToken('--color-personal', '#9a3412');

  const bannerTitle = currentStreak > 0 ? 'Keep going!' : 'Start a streak';
  const bannerText =
    currentStreak > 0
      ? `You’re on a ${plural(currentStreak, 'day')} streak. ${plural(completedToday, 'task')} done today.`
      : 'Complete a task today to begin your streak.';

  return (
    <ScrollView
      className='flex-1 bg-canvas'
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingHorizontal: 20,
        paddingBottom: 32,
        gap: 18,
        flexGrow: 1,
      }}
    >
      <Text className='text-[28px] font-extrabold text-ink'>Stats</Text>

      {!hasHistory ? (
        <StatsEmptyState />
      ) : (
        <>
          <RangeTabs value={range} onChange={setRange} />

          <Text className='text-sm text-muted'>{summary}</Text>

          <BarChart buckets={buckets} unit={UNIT[range]} />

          <View className='flex-row gap-3'>
            <StatCard
              icon={CircleCheck}
              iconColor={study}
              iconBg='bg-study-bg'
              value={completionRate === null ? '—' : `${completionRate}%`}
              label='Completion Rate'
              detail={
                total === 0 ? 'No tasks yet' : `${completed} of ${total} tasks`
              }
            />
            <StatCard
              icon={Flame}
              iconColor={personal}
              iconBg='bg-personal-bg'
              value={String(currentStreak)}
              label='Day Streak'
              detail={`Best: ${plural(bestStreak, 'day')}`}
            />
          </View>

          <StreakBanner title={bannerTitle} text={bannerText} />
        </>
      )}
    </ScrollView>
  );
}
