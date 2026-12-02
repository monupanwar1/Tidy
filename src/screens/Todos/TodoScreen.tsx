import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, SectionList, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DateStrip } from '../../components/todos/DateStrip';
import { DeleteDialog } from '../../components/todos/DeleteDialog';
import { FilterTabs } from '../../components/todos/FilterTabs';
import { TodoRow } from '../../components/todos/TodoRow';
import { TodosEmptyState } from '../../components/todos/TodosEmptyState';
import type { TodoSection } from '../../features/todos/types';

import { useTodosData } from '@/features/todos/useTodoData';
import { hapticLight, hapticMedium, hapticSelection } from '@/utils/haptics';
import type { Task } from '../../types';
import { formatLongDate, isTaskOverdue } from '../../utils/todoDateUtils';

const Separator = () => <View className='h-2.5' />;

export function TodosScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    days,
    selectedDateKey,
    selectDate,
    markedDateKeys,
    filter,
    setFilter,
    counts,
    sections,
    getCategory,
    toggleTask,
    deleteTask,
  } = useTodosData();

  const [target, setTarget] = useState<Task | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const requestDelete = (task: Task) => {
    hapticMedium();
    setTarget(task);
    setDialogOpen(true);
  };

  const confirmDelete = () => {
    if (target) deleteTask(target.id);
    hapticMedium();
    setDialogOpen(false);
  };

  const handleDateSelect = (dateKey: string) => {
    if (dateKey === selectedDateKey) return;
    hapticSelection();
    selectDate(dateKey);
  };
  // New tasks start on the day selected in the date strip
  const openAddTask = () => {
    hapticLight();
    router.push({ pathname: '/add-task', params: { date: selectedDateKey } });
  };
  // Until a separate details screen exists (Feature 6), tapping a task opens it for editing
  const openTask = (task: Task) => {
    hapticLight();
    router.push({ pathname: '/add-task', params: { id: task.id } });
  };

  const leftText =
    counts.all === 0
      ? 'No tasks planned'
      : counts.active === 0
        ? 'All tasks done'
        : `${counts.active} ${counts.active === 1 ? 'task' : 'tasks'} left`;

  return (
    <View className='flex-1 bg-canvas'>
      <View className='gap-4 pb-2' style={{ paddingTop: insets.top + 16 }}>
        <View className='flex-row items-center justify-between px-5'>
          <View className='gap-0.5'>
            <Text className='text-[28px] font-extrabold text-ink'>Todos</Text>
            <Text className='text-sm text-muted'>
              {formatLongDate(selectedDateKey)}
            </Text>
            <Text className='text-sm font-semibold text-ink'>{leftText}</Text>
          </View>
          <Pressable
            accessibilityRole='button'
            accessibilityLabel='Add task'
            onPress={openAddTask}
            className='h-11 w-11 items-center justify-center rounded-full bg-primary active:opacity-80'
          >
            <Plus size={22} color='white' />
          </Pressable>
        </View>

        <DateStrip
          days={days}
          selectedKey={selectedDateKey}
          markedKeys={markedDateKeys}
          onSelect={handleDateSelect}
        />

        <View className='px-5'>
          <FilterTabs value={filter} counts={counts} onChange={setFilter} />
        </View>
      </View>

      <SectionList<Task, TodoSection>
        sections={sections}
        keyExtractor={(task) => task.id}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 32,
          flexGrow: 1,
        }}
        renderSectionHeader={({ section }) => (
          <View className='flex-row items-baseline gap-2 pb-2 pt-4'>
            <Text className='text-base font-bold text-ink'>
              {section.title}
            </Text>
            <Text className='text-[13px] text-muted'>
              {section.data.length}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TodoRow
            task={item}
            category={getCategory(item)}
            overdue={isTaskOverdue(item)}
            onToggle={toggleTask}
            onOpen={openTask}
            onRequestDelete={requestDelete}
          />
        )}
        ListEmptyComponent={
          <TodosEmptyState filter={filter} onAdd={openAddTask} />
        }
      />

      <DeleteDialog
        visible={dialogOpen}
        taskTitle={target?.title ?? ''}
        onCancel={() => setDialogOpen(false)}
        onConfirm={confirmDelete}
      />
    </View>
  );
}
