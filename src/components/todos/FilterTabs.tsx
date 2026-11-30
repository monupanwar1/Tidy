import { TodoCounts, TodoFilter } from '@/features/todos/types';
import { hapticSelection } from '@/utils/haptics';
import { Pressable, Text, View } from 'react-native';

const FILTERS: { key: TodoFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'done', label: 'Done' },
];

type FilterTabsProps = {
  value: TodoFilter;
  counts: TodoCounts;
  onChange: (filter: TodoFilter) => void;
};

export function FilterTabs({ value, counts, onChange }: FilterTabsProps) {
  return (
    <View className='flex-row rounded-xl bg-primary-soft p-[3px]'>
      {FILTERS.map((f) => {
        const selected = f.key === value;
        return (
          <Pressable
            key={f.key}
            accessibilityRole='button'
            accessibilityState={{ selected }}
            accessibilityLabel={`${f.label}, ${counts[f.key]} tasks`}
            onPress={() => {
              hapticSelection();
              onChange(f.key);
            }}
            className={`min-h-11 flex-1 items-center justify-center rounded-[10px] ${
              selected ? 'bg-card' : ''
            }`}
          >
            <Text
              className={`text-sm font-semibold ${selected ? 'text-primary' : 'text-muted'}`}
            >
              {f.label} {counts[f.key]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
