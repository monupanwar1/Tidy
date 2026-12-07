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
    <View className='flex-row rounded-[14px] border border-line bg-card p-1'>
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
            className={`min-h-10 flex-1 items-center justify-center rounded-[10px] ${
              selected ? 'bg-primary-soft' : ''
            }`}
          >
            <Text
              className={`text-sm font-semibold ${
                selected ? 'text-primary-text' : 'text-muted'
              }`}
            >
              {f.label} ({counts[f.key]})
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
