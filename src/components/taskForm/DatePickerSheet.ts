
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomSheet } from '../common/BottomSheet';
import { useColorToken } from '../../hooks/useColorToken';

import { dateFromKey, toDateKey } from '../../utils/todoDateUtils';
import { buildMonthGrid } from '@/utils/calenderUtils';

const MONTHS_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

type DatePickerSheetProps = {
  visible: boolean;
  session: number;
  value: string | null;
  onSelect: (dateKey: string) => void;
  onClear: () => void;
  onClose: () => void;
};

type CalendarProps = Pick<
  DatePickerSheetProps,
  'value' | 'onSelect' | 'onClear'
>;

function Calendar({ value, onSelect, onClear }: CalendarProps) {
  const ink = useColorToken('--color-ink', '#0f172a');

  const start = value ? dateFromKey(value) : new Date();

  const [year, setYear] = useState(start.getFullYear());
  const [month, setMonth] = useState(start.getMonth());

  const todayKey = toDateKey(new Date());
  const cells = buildMonthGrid(year, month);

  const go = (delta: number) => {
    const date = new Date(year, month + delta, 1);

    setYear(date.getFullYear());
    setMonth(date.getMonth());
  };

  return (
    <View className="gap-3">
      {/* Month navigation */}
      <View className="flex-row items-center justify-between">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Previous month"
          onPress={() => go(-1)}
          className="h-11 w-11 items-center justify-center rounded-full active:opacity-60"
        >
          <ChevronLeft size={22} color={ink} />
        </Pressable>

        <Text accessibilityRole="header" className="text-base font-bold text-ink">
          {MONTHS_FULL[month]} {year}
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Next month"
          onPress={() => go(1)}
          className="h-11 w-11 items-center justify-center rounded-full active:opacity-60"
        >
          <ChevronRight size={22} color={ink} />
        </Pressable>
      </View>

      {/* Weekday headers */}
      <View className="flex-row">
        {WEEKDAY_HEADERS.map((day) => (
          <View key={day} className="flex-1 items-center">
            <Text className="text-xs font-semibold text-muted">
              {day}
            </Text>
          </View>
        ))}
      </View>

      {/* Calendar dates */}
      <View className="flex-row flex-wrap">
        {cells.map((day, index) => {
          if (day === null) {
            return (
              <View
                key={`blank-${index}`}
                className="h-11 w-[14.2857%]"
              />
            );
          }

          const key = toDateKey(new Date(year, month, day));
          const selected = key === value;
          const isToday = key === todayKey;

          return (
            <View
              key={key}
              className="h-11 w-[14.2857%] items-center justify-center"
            >
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={`${day} ${MONTHS_FULL[month]} ${year}${isToday ? ', today' : ''}`}
                onPress={() => onSelect(key)}
                className={`h-10 w-10 items-center justify-center rounded-full border ${
                  selected
                    ? 'border-primary bg-primary'
                    : isToday
                      ? 'border-primary-text'
                      : 'border-transparent'
                }`}
              >
                <Text
                  className={`text-[15px] ${
                    selected
                      ? 'font-bold text-white'
                      : isToday
                        ? 'font-bold text-primary-text'
                        : 'text-ink'
                  }`}
                >
                  {day}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>

      {/* Clear date */}
      <Pressable
        accessibilityRole="button"
        onPress={onClear}
        className="min-h-11 items-center justify-center rounded-xl border border-line active:opacity-70"
      >
        <Text className="text-[15px] font-semibold text-ink">
          No date
        </Text>
      </Pressable>
    </View>
  );
}

export function DatePickerSheet({
  visible,
  session,
  value,
  onSelect,
  onClear,
  onClose,
}: DatePickerSheetProps) {
  return (
    <BottomSheet
      visible={visible}
      title="Choose a date"
      onClose={onClose}
    >
      <Calendar
        key={session}
        value={value}
        onSelect={onSelect}
        onClear={onClear}
      />
    </BottomSheet>
  );
}
