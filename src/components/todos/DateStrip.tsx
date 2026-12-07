import { useEffect, useRef } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  View,
  type ScrollViewInstance,
} from 'react-native';

import type { DateStripDay } from '../../utils/todoDateUtils';

const ITEM_WIDTH = 52;
const GAP = 8;

type DateStripProps = {
  days: DateStripDay[];
  selectedKey: string;
  markedKeys: ReadonlySet<string>;
  onSelect: (key: string) => void;
};

export function DateStrip({
  days,
  selectedKey,
  markedKeys,
  onSelect,
}: DateStripProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);

  useEffect(() => {
    const index = days.findIndex((d) => d.key === selectedKey);
    if (index < 0) return;
    scrollRef.current?.scrollTo({
      x: Math.max(0, index * (ITEM_WIDTH + GAP) - 120),
      animated: true,
    });
  }, [days, selectedKey]);

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: GAP, paddingHorizontal: 20 }}
    >
      {days.map((day) => {
        const selected = day.key === selectedKey;
        const marked = markedKeys.has(day.key);

        return (
          <Pressable
            key={day.key}
            accessibilityRole='button'
            accessibilityState={{ selected }}
            accessibilityLabel={day.a11yLabel}
            onPress={() => onSelect(day.key)}
            className={`w-[52px] items-center gap-1 rounded-2xl border py-2.5 active:opacity-80 ${
              selected
                ? 'border-primary bg-primary'
                : day.isToday
                  ? 'border-primary bg-primary-soft'
                  : 'border-line bg-card'
            }`}
          >
            <Text
              className={`text-xs font-semibold ${
                selected
                  ? 'text-white'
                  : day.isToday
                    ? 'text-primary-text'
                    : 'text-muted'
              }`}
            >
              {day.weekday}
            </Text>
            <Text
              className={`text-lg font-bold ${
                selected
                  ? 'text-white'
                  : day.isToday
                    ? 'text-primary-text'
                    : 'text-ink'
              }`}
            >
              {day.dayOfMonth}
            </Text>
            <View
              className={`h-1.5 w-1.5 rounded-full ${
                marked
                  ? selected
                    ? 'bg-white'
                    : 'bg-primary'
                  : 'bg-transparent'
              }`}
            />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
