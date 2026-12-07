import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomSheet } from '../common/BottomSheet';
import {
  formatTimeValue,
  type TimeValue,
} from '../../features/tasks/taskFormUtils';

const HOURS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const MINUTES = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

type TimePickerSheetProps = {
  visible: boolean;
  session: number; // changes each time the sheet opens, so it starts from the chosen time
  value: TimeValue | null;
  onSet: (time: TimeValue) => void;
  onClear: () => void;
  onClose: () => void;
};

function Cell({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole='button'
      accessibilityState={{ selected }}
      onPress={onPress}
      className={`h-11 flex-1 items-center justify-center rounded-xl border ${
        selected ? 'border-primary bg-primary' : 'border-line bg-canvas'
      }`}
    >
      <Text
        className={`text-[15px] font-semibold ${selected ? 'text-white' : 'text-ink'}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function rows<T>(items: T[], perRow: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += perRow)
    out.push(items.slice(i, i + perRow));
  return out;
}

function Picker({
  value,
  onSet,
  onClear,
}: Pick<TimePickerSheetProps, 'value' | 'onSet' | 'onClear'>) {
  const initial = value ?? { hour: 9, minute: 0 };
  const [h12, setH12] = useState(initial.hour % 12 || 12);
  const [minute, setMinute] = useState(initial.minute - (initial.minute % 5));
  const [pm, setPm] = useState(initial.hour >= 12);

  const hour24 = (h12 % 12) + (pm ? 12 : 0);
  // 12:00 AM is stored the same way as "no time", so it can't be chosen
  const blocked = hour24 === 0 && minute === 0;
  const preview = formatTimeValue({ hour: hour24, minute });

  return (
    <View className='gap-3'>
      <Text className='text-center text-3xl font-extrabold text-ink'>
        {preview}
      </Text>

      <View className='gap-2'>
        {rows(HOURS, 4).map((r, i) => (
          <View key={i} className='flex-row gap-2'>
            {r.map((h) => (
              <Cell
                key={h}
                label={String(h)}
                selected={h === h12}
                onPress={() => setH12(h)}
              />
            ))}
          </View>
        ))}
      </View>

      <View className='gap-2'>
        {rows(MINUTES, 6).map((r, i) => (
          <View key={i} className='flex-row gap-2'>
            {r.map((m) => (
              <Cell
                key={m}
                label={String(m).padStart(2, '0')}
                selected={m === minute}
                onPress={() => setMinute(m)}
              />
            ))}
          </View>
        ))}
      </View>

      <View className='flex-row gap-2'>
        <Cell label='AM' selected={!pm} onPress={() => setPm(false)} />
        <Cell label='PM' selected={pm} onPress={() => setPm(true)} />
      </View>

      {blocked ? (
        <Text className='text-center text-xs text-muted'>
          12:00 AM isn’t available. Pick 12:05 AM or later.
        </Text>
      ) : null}

      <View className='flex-row gap-3'>
        <Pressable
          accessibilityRole='button'
          onPress={onClear}
          className='min-h-[52px] flex-1 items-center justify-center rounded-[14px] border border-line active:opacity-75'
        >
          <Text className='text-[15px] font-semibold text-ink'>No time</Text>
        </Pressable>
        <Pressable
          accessibilityRole='button'
          accessibilityState={{ disabled: blocked }}
          disabled={blocked}
          onPress={() => onSet({ hour: hour24, minute })}
          className={`min-h-[52px] flex-1 items-center justify-center rounded-[14px] bg-primary active:opacity-75 ${
            blocked ? 'opacity-40' : ''
          }`}
        >
          <Text className='text-[15px] font-bold text-white'>Done</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function TimePickerSheet({
  visible,
  session,
  value,
  onSet,
  onClear,
  onClose,
}: TimePickerSheetProps) {
  return (
    <BottomSheet visible={visible} title='Choose a time' onClose={onClose}>
      <Picker key={session} value={value} onSet={onSet} onClear={onClear} />
    </BottomSheet>
  );
}
