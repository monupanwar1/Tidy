import { Check } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Category, Task } from '../../types';
import { formatDueLabel, formatTime } from '../../utils/dateUtils';
import { getCategoryStyle } from '../categories/categoryStyles';
import { Icon } from '../common/Icon';

type Props = {
  task: Task;
  category?: Category;
  onToggle: () => void;
};

export function TaskRow({ task, category, onToggle }: Props) {
  const done = Boolean(task.completedAt);
  const style = category ? getCategoryStyle(category.color) : undefined;

  // Status line follows completedAt: "Done • time" when done, due time otherwise.
  const status =
    done && task.completedAt
      ? `Done \u2022 ${formatTime(task.completedAt)}`
      : task.dueAt
        ? formatDueLabel(task.dueAt)
        : undefined;

  return (
    <View className='flex-row items-center gap-3.5 py-3'>
      <Pressable
        onPress={onToggle}
        hitSlop={10}
        accessibilityRole='checkbox'
        accessibilityState={{ checked: done }}
        accessibilityLabel={`Mark ${task.title} as ${done ? 'not done' : 'done'}`}
        className={`h-7 w-7 items-center justify-center rounded-full border-2 ${
          done ? 'border-primary bg-primary' : 'border-primary/30'
        }`}
      >
        {done ? (
          <Icon icon={Check} size={16} strokeWidth={3} color='white' />
        ) : null}
      </Pressable>

      <Pressable
        onPress={onToggle}
        className='flex-1'
        accessibilityRole='checkbox'
        accessibilityState={{ checked: done }}
        accessibilityLabel={`${task.title}, ${done ? 'done' : 'not done'}`}
      >
        <Text
          className={`text-[15px] font-semibold ${done ? 'text-muted line-through' : 'text-ink'}`}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        {status ? (
          <Text className='mt-0.5 text-xs font-medium text-muted'>
            {status}
          </Text>
        ) : null}
      </Pressable>

      {category && style ? (
        <View className={`rounded-full px-2.5 py-1 ${style.tint}`}>
          <Text className={`text-[11px] font-bold ${style.text}`}>
            {category.name}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
