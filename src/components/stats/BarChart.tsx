import { Text, View } from 'react-native';

import type { ChartBucket } from '../../features/stats/types';

const PLOT_HEIGHT = 168;
const TICKS = [100, 75, 50, 25, 0];

type BarChartProps = {
  buckets: ChartBucket[];
  unit: string; // "day", "week" or "month", used in the screen-reader summary
};

// Plain Views, no chart library. Bar height = completion rate (0-100) for that bucket.
export function BarChart({ buckets, unit }: BarChartProps) {
  const description =
    `Completion rate by ${unit}. ` +
    buckets
      .filter((b) => !b.isFuture)
      .map(
        (b) =>
          `${b.label}, ${b.rate === null ? 'no tasks' : `${b.rate} percent`}`,
      )
      .join('. ');

  return (
    <View accessible accessibilityRole='image' accessibilityLabel={description}>
      <View className='flex-row'>
        {/* Y-axis labels */}
        <View className='w-9' style={{ height: PLOT_HEIGHT }}>
          {TICKS.map((t) => (
            <Text
              key={t}
              className='absolute right-2 text-[11px] leading-[14px] text-muted'
              style={{ top: ((100 - t) / 100) * PLOT_HEIGHT - 7 }}
            >
              {t}
            </Text>
          ))}
        </View>

        {/* Plot area */}
        <View className='flex-1' style={{ height: PLOT_HEIGHT }}>
          {TICKS.map((t) => (
            <View
              key={t}
              className='absolute left-0 right-0 h-px bg-line'
              style={{ top: ((100 - t) / 100) * PLOT_HEIGHT }}
            />
          ))}
          <View className='absolute inset-0 flex-row gap-1.5 px-1.5'>
            {buckets.map((b) => (
              <View
                key={b.key}
                className='h-full flex-1 items-center justify-end'
              >
                {b.rate !== null ? (
                  <View
                    className={`w-full max-w-8 rounded-t-lg bg-primary ${
                      b.isCurrent ? '' : 'opacity-40'
                    }`}
                    style={{ height: `${Math.max(b.rate, 3)}%` }}
                  />
                ) : null}
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* X-axis labels */}
      <View className='flex-row'>
        <View className='w-9' />
        <View className='flex-1 flex-row gap-1.5 px-1.5 pt-2'>
          {buckets.map((b) => (
            <View key={b.key} className='flex-1 items-center'>
              <Text
                className={`text-xs ${b.isCurrent ? 'font-bold text-ink' : 'text-muted'}`}
                numberOfLines={1}
              >
                {b.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
