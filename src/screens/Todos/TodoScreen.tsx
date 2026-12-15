import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { SectionList, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AddFab } from '@/components/common/AddFab';
import { BottomSheet } from '@/components/common/BottomSheet';
import { Button } from '@/components/common/Button';
import { SwipeToDeleteRow } from '@/components/common/SwipeToDeleteRow';
import { DatePickerSheet } from '@/components/taskForm/DatePickerSheet';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/context/ToastContext';
import { buildDueAt, readDue } from '@/features/tasks/taskFormUtils';
import { useTodosData } from '@/features/todos/useTodoData';
import { hapticLight, hapticMedium, hapticSelection } from '@/utils/haptics';
import { DateStrip } from '../../components/todos/DateStrip';
import { DeleteDialog } from '../../components/todos/DeleteDialog';
import { FilterTabs } from '../../components/todos/FilterTabs';
import { TodoRow } from '../../components/todos/TodoRow';
import { TodosEmptyState } from '../../components/todos/TodosEmptyState';
import type { TodoSection } from '../../features/todos/types';
import type { Task } from '../../types';
import {
  formatLongDate,
  isTaskOverdue,
  toDateKey,
} from '../../utils/todoDateUtils';

const Separator = () => <View className='h-2.5' />;

export function TodosScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { updateTask, restoreTask } = useAppData();
  const { showToast } = useToast();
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

  const [menuTask, setMenuTask] = useState<Task | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [rescheduleTarget, setRescheduleTarget] = useState<Task | null>(null);
  const [rescheduleSession, setRescheduleSession] = useState(0);

  const params = useLocalSearchParams<{
    date?: string;
    filter?: string;
    reset?: string;
  }>();

  // `reset` is only sent when arriving from Home's See all, so plain tab visits
  // keep whatever date and filter the user left behind.
  useEffect(() => {
    if (!params.reset) return;
    const date =
      typeof params.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(params.date)
        ? params.date
        : toDateKey(new Date());
    selectDate(date);
    const nextFilter = params.filter;
    if (
      nextFilter === 'all' ||
      nextFilter === 'active' ||
      nextFilter === 'done'
    ) {
      setFilter(nextFilter);
    }
  }, [params.reset, params.date, params.filter, selectDate, setFilter]);

  const handleSwipeDelete = (task: Task) => {
    deleteTask(task.id);
    showToast({
      message: 'Task deleted',
      actionLabel: 'Undo',
      onAction: () => restoreTask(task),
    });
  };

  const openMenu = (task: Task) => {
    hapticMedium();
    setMenuTask(task);
  };

  const confirmDelete = () => {
    if (deleteTarget) deleteTask(deleteTarget.id);
    hapticMedium();
    setDeleteTarget(null);
  };

  const handleDateSelect = (dateKey: string) => {
    if (dateKey === selectedDateKey) return;
    hapticSelection();
    selectDate(dateKey);
  };

  const openAddTask = () => {
    hapticLight();
    router.push({ pathname: '/add-task', params: { date: selectedDateKey } });
  };

  const openTask = (task: Task) => {
    hapticLight();
    router.push({ pathname: '/add-task', params: { id: task.id } });
  };

  const handleRescheduleSelect = (dateKey: string) => {
    if (!rescheduleTarget) return;
    const { time } = readDue(rescheduleTarget);
    const nextDueAt = buildDueAt(dateKey, time);
    updateTask(rescheduleTarget.id, { dueAt: nextDueAt });
    setRescheduleTarget(null);
    showToast({ message: 'Task rescheduled' });
  };

  const handleRescheduleClear = () => {
    if (!rescheduleTarget) return;
    updateTask(rescheduleTarget.id, { dueAt: undefined, reminderAt: undefined });
    setRescheduleTarget(null);
    showToast({ message: 'Date cleared' });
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
        <View className='gap-0.5 px-5'>
          <Text className='text-2xl font-bold text-ink'>Todos</Text>
          <Text className='text-sm text-muted'>
            {formatLongDate(selectedDateKey)}
          </Text>
          <Text className='text-sm font-semibold text-ink'>{leftText}</Text>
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
          paddingBottom: 100,
          flexGrow: 1,
        }}
        renderSectionHeader={({ section }) => (
          <View className='pb-2 pt-4'>
            <Text className='text-xs font-semibold uppercase tracking-wider text-muted'>
              {section.title}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <SwipeToDeleteRow onDelete={() => handleSwipeDelete(item)}>
            <TodoRow
              task={item}
              category={getCategory(item)}
              overdue={isTaskOverdue(item)}
              onToggle={toggleTask}
              onOpen={openTask}
              onLongPress={openMenu}
            />
          </SwipeToDeleteRow>
        )}
        ListEmptyComponent={
          <TodosEmptyState filter={filter} onAdd={openAddTask} />
        }
      />

      <AddFab onPress={openAddTask} />

      <BottomSheet
        visible={menuTask !== null}
        title={menuTask?.title ?? 'Task options'}
        onClose={() => setMenuTask(null)}
        showCancel
      >
        <View className='gap-2.5'>
          <Button
            label='Edit'
            variant='secondary'
            fullWidth
            onPress={() => {
              const target = menuTask;
              setMenuTask(null);
              if (target) openTask(target);
            }}
          />
          <Button
            label='Reschedule'
            variant='secondary'
            fullWidth
            onPress={() => {
              const target = menuTask;
              setMenuTask(null);
              if (target) {
                setRescheduleSession((s) => s + 1);
                setRescheduleTarget(target);
              }
            }}
          />
          <Button
            label='Delete'
            variant='destructive'
            fullWidth
            onPress={() => {
              const target = menuTask;
              setMenuTask(null);
              if (target) setDeleteTarget(target);
            }}
          />
        </View>
      </BottomSheet>

      <DatePickerSheet
        visible={rescheduleTarget !== null}
        session={rescheduleSession}
        value={rescheduleTarget ? readDue(rescheduleTarget).dateKey : null}
        onSelect={handleRescheduleSelect}
        onClear={handleRescheduleClear}
        onClose={() => setRescheduleTarget(null)}
      />

      <DeleteDialog
        visible={deleteTarget !== null}
        taskTitle={deleteTarget?.title ?? ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </View>
  );
}
