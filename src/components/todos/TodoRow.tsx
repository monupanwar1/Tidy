import { Check, Clock } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';
import type { Category, Task } from '../../types';
import { formatTime, hasDueTime } from '../../utils/todoDateUtils';
import { getCategoryStyle } from '../categories/categoryStyles';

type TodoRowProps = {
  task: Task;
  category?: Category;
  overdue: boolean;
  onToggle: (id: string) => void;
  onOpen: (task: Task) => void;
  onLongPress: (task: Task) => void;
};

export function TodoRow({
  task,
  category,
  overdue,
  onToggle,
  onOpen,
  onLongPress,
}: TodoRowProps) {
  const done = Boolean(task.completedAt);
  const muted = useColorToken('--color-muted', '#77738C');
  const hasTime = hasDueTime(task);
  const timeLabel = hasTime ? formatTime(task.dueAt as string) : null;
  const chip = category ? getCategoryStyle(category.color) : undefined;

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={done ? `${task.title}, completed` : task.title}
      accessibilityHint='Opens task details. Long press for options.'
      delayLongPress={350}
      onPress={() => onOpen(task)}
      onLongPress={() => onLongPress(task)}
      className='flex-row items-center gap-3 rounded-[16px] border border-line bg-card p-3.5 active:opacity-80'
    >
      <Pressable
        accessibilityRole='checkbox'
        accessibilityState={{ checked: done }}
        accessibilityLabel={
          done ? `Mark ${task.title} as not done` : `Mark ${task.title} as done`
        }
        hitSlop={10}
        onPress={() => onToggle(task.id)}
        className={`h-6 w-6 items-center justify-center rounded-lg ${
          done ? 'bg-primary' : 'border-2 border-checkbox'
        }`}
      >
        {done ? <Check size={14} strokeWidth={3} color='white' /> : null}
      </Pressable>

      <View className='flex-1 gap-1.5'>
        <Text
          className={`text-[15px] font-semibold ${done ? 'text-muted line-through' : 'text-ink'}`}
          numberOfLines={2}
        >
          {task.title}
        </Text>

        {category || timeLabel || overdue ? (
          <View className='flex-row flex-wrap items-center gap-x-2.5 gap-y-1'>
            {timeLabel ? (
              <View className='flex-row items-center gap-1'>
                <Clock size={12} color={muted} />
                <Text className='text-xs text-muted'>{timeLabel}</Text>
              </View>
            ) : null}

            {category && chip ? (
              <View className={`rounded-full px-2.5 py-0.5 ${chip.tint}`}>
                <Text className={`text-[11px] font-semibold ${chip.text}`}>
                  {category.name}
                </Text>
              </View>
            ) : null}

            {overdue ? (
              <View className='rounded-full bg-danger-soft px-2 py-0.5'>
                <Text className='text-[11px] font-semibold text-danger-text'>
                  Overdue
                </Text>
              </View>
            ) : null}
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}
