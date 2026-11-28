import { Check, Clock } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';
import type { Category, Task } from '../../types';
import { formatTime, hasDueTime } from '../../utils/todoDateUtils';
import { TODO_CATEGORY_STYLES } from './TodoCategoryStyles';


type TodoRowProps = {
  task: Task;
  category?: Category;
  overdue: boolean;
  onToggle: (id: string) => void;
  onOpen: (task: Task) => void;
  onRequestDelete: (task: Task) => void;
};

export function TodoRow({
  task,
  category,
  overdue,
  onToggle,
  onOpen,
  onRequestDelete,
}: TodoRowProps) {
  const done = Boolean(task.completedAt);
  const muted = useColorToken('--color-muted', '#5b6270');
  const danger = useColorToken('--color-danger-text', '#b91c1c');
  const hasTime = hasDueTime(task);
  const timeLabel = hasTime
    ? overdue
      ? `Overdue, ${formatTime(task.dueAt as string)}`
      : formatTime(task.dueAt as string)
    : overdue
      ? 'Overdue'
      : null;
  const chip = category ? TODO_CATEGORY_STYLES[category.color] : undefined;

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={done ? `${task.title}, completed` : task.title}
      accessibilityHint='Opens task details. Long press to delete.'
      accessibilityActions={[{ name: 'delete', label: 'Delete task' }]}
      onAccessibilityAction={(e) => {
        if (e.nativeEvent.actionName === 'delete') onRequestDelete(task);
      }}
      delayLongPress={350}
      onPress={() => onOpen(task)}
      onLongPress={() => onRequestDelete(task)}
      className='flex-row items-center gap-3 rounded-[18px] border border-line bg-card p-3.5 active:opacity-70'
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
        >
          {task.title}
        </Text>

        {category || timeLabel ? (
          <View className='flex-row flex-wrap items-center gap-x-2.5 gap-y-1'>
            {category && chip ? (
              <View className={`rounded-full px-2.5 py-0.5 ${chip.box}`}>
                <Text className={`text-[11px] font-semibold ${chip.text}`}>
                  {category.name}
                </Text>
              </View>
            ) : null}
            {timeLabel ? (
              <View className='flex-row items-center gap-1'>
                <Clock size={13} color={overdue ? danger : muted} />
                <Text
                  className={`text-xs ${overdue ? 'font-semibold text-danger-text' : 'text-muted'}`}
                >
                  {timeLabel}
                </Text>
              </View>
            ) : null}
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}
