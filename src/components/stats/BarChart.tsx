import { Text, View } from 'react-native';

import type { ChartBucket } from '../../features/stats/types';

const PLOT_HEIGHT = 168;
const TICKS = [100, 75, 50, 25, 0];

type BarChartProps = {
  buckets: ChartBucket[];
  unit: string;
};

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
    <View
      accessible
      accessibilityRole='image'
      accessibilityLabel={description}
      className='rounded-[20px] border border-line bg-card p-4'
    >
      <View className='flex-row'>
        {/* Y-axis labels */}
        <View className='w-8' style={{ height: PLOT_HEIGHT }}>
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
          <View className='absolute inset-0 flex-row gap-1.5 px-1'>
            {buckets.map((b) => {
              const barOpacity = b.isCurrent
                ? 'opacity-100'
                : b.isFuture
                  ? 'opacity-20'
                  : 'opacity-55';
              const heightPercent = b.isFuture
                ? 8
                : b.rate !== null
                  ? Math.max(b.rate, 4)
                  : 0;

              return (
                <View
                  key={b.key}
                  className='h-full flex-1 items-center justify-end'
                >
                  {heightPercent > 0 ? (
                    <View
                      className={`w-full max-w-7 rounded-t-md bg-primary ${barOpacity}`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>
      </View>

      {/* X-axis labels */}
      <View className='flex-row'>
        <View className='w-8' />
        <View className='flex-1 flex-row gap-1.5 px-1 pt-2'>
          {buckets.map((b) => (
            <View key={b.key} className='flex-1 items-center'>
              <Text
                className={`text-xs ${
                  b.isCurrent
                    ? 'font-bold text-primary-text'
                    : b.isFuture
                      ? 'text-muted opacity-50'
                      : 'text-muted'
                }`}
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
