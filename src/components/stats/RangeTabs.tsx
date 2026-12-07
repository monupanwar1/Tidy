import { Pressable, Text, View } from 'react-native';

import type { StatsRange } from '../../features/stats/types';
import { hapticSelection } from '../../utils/haptics';

const RANGES: { key: StatsRange; label: string }[] = [
  { key: 'week', label: 'Week' },
  { key: 'month', label: 'Month' },
  { key: 'all', label: 'All' },
];

type RangeTabsProps = {
  value: StatsRange;
  onChange: (range: StatsRange) => void;
};

export function RangeTabs({ value, onChange }: RangeTabsProps) {
  return (
    <View className='flex-row gap-2'>
      {RANGES.map((r) => {
        const selected = r.key === value;
        return (
          <Pressable
            key={r.key}
            accessibilityRole='button'
            accessibilityState={{ selected }}
            onPress={() => {
              hapticSelection();
              onChange(r.key);
            }}
            className={`min-h-10 items-center justify-center rounded-full border px-4 active:opacity-80 ${
              selected
                ? 'border-primary bg-primary-soft'
                : 'border-line bg-card'
            }`}
          >
            <Text
              className={`text-sm font-semibold ${
                selected ? 'text-primary-text' : 'text-ink'
              }`}
            >
              {r.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
