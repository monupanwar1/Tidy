import {
  ClipboardList,
  ListChecks,
  Sparkles,
  type LucideIcon,
} from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import type { TodoFilter } from '../../features/todos/types';
import { useColorToken } from '../../hooks/useColorToken';

const COPY: Record<
  TodoFilter,
  { icon: LucideIcon; title: string; text: string }
> = {
  all: {
    icon: ClipboardList,
    title: 'No tasks for this day',
    text: 'Add a task to start planning.',
  },
  active: {
    icon: Sparkles,
    title: 'All caught up',
    text: 'Everything planned for this day is done.',
  },
  done: {
    icon: ListChecks,
    title: 'Nothing completed yet',
    text: 'Tasks you finish will show up here.',
  },
};

type TodosEmptyStateProps = {
  filter: TodoFilter;
  onAdd: () => void;
};

export function TodosEmptyState({ filter, onAdd }: TodosEmptyStateProps) {
  const primary = useColorToken('--color-primary', '#4338ca');
  const { icon: Icon, title, text } = COPY[filter];

  return (
    <View className='flex-1 items-center justify-center gap-2 pb-24 pt-10'>
      <View className='h-16 w-16 items-center justify-center rounded-full bg-primary-soft'>
        <Icon size={28} color={primary} />
      </View>
      <Text className='mt-2 text-[17px] font-bold text-ink'>{title}</Text>
      <Text className='text-center text-sm text-muted'>{text}</Text>
      {filter === 'all' ? (
        <Pressable
          accessibilityRole='button'
          onPress={onAdd}
          className='mt-3 min-h-11 items-center justify-center rounded-xl bg-primary px-5 active:opacity-80'
        >
          <Text className='text-sm font-bold text-white'>Add task</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
