import * as Clipboard from 'expo-clipboard';
import { Alert, ScrollView, Share, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CategoryGrid } from '@/components/categories/CategoryGrid';
import { AddFab } from '@/components/common/AddFab';
import { SectionHeader } from '@/components/common/SectionHeader';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ProgressCard } from '@/components/home/ProgressCard';
import { TaskRow } from '@/components/tasks/TaskRow';
import { useAppData } from '@/context/AppDataContext'; // added import
import { useRouter } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { isSameDay } from '../../utils/dateUtils';

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data, toggleTask, unreadNotificationCount } = useAppData();
  const { profile, tasks, categories } = data;

  const getCategory = useCallback(
    (id?: string) => categories.find((c) => c.id === id),
    [categories],
  );

  const todaysTasks = useMemo(() => {
    const now = new Date();
    return tasks.filter((t) => t.dueAt && isSameDay(new Date(t.dueAt), now));
  }, [tasks]);

  const progress = useMemo(() => {
    const total = todaysTasks.length;
    const done = todaysTasks.filter((t) => t.completedAt).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, percent };
  }, [todaysTasks]);

  const categorySummaries = useMemo(
    () =>
      categories.map((category) => ({
        category,
        count: todaysTasks.filter((t) => t.categoryId === category.id).length,
      })),
    [categories, todaysTasks],
  );

  const upcoming = useMemo(
    () =>
      todaysTasks
        .filter((t) => !t.completedAt)
        .sort((a, b) => (a.dueAt ?? '').localeCompare(b.dueAt ?? ''))
        .slice(0, 3),
    [todaysTasks],
  );

  const hasUnreadNotifications = unreadNotificationCount > 0;

  const shareDailyTasks = async () => {
    const lines = todaysTasks.map(
      (t) => `${t.completedAt ? '[x]' : '[ ]'} ${t.title}`,
    );
    const summary =
      todaysTasks.length === 0
        ? "Today's Tasks: No tasks scheduled for today."
        : `Today's Tasks (${progress.done}/${progress.total} done)\n${lines.join('\n')}`;

    await Clipboard.setStringAsync(summary);
    try {
      await Share.share({
        title: "Today's Tasks",
        message: summary,
      });
    } catch {
      Alert.alert(
        'Copied to clipboard',
        "Today's tasks were copied to your clipboard.",
      );
    }
  };

  // Navigation is wired in later features (notifications, add task, todos, task details).
  return (
    <View className='flex-1 bg-canvas' style={{ paddingTop: insets.top }}>
      <ScrollView
        contentContainerClassName='px-5 pt-3 pb-28'
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader
          name={profile.name}
          hasUnread={hasUnreadNotifications}
          onBellPress={() => router.push('/notifications')}
          onSharePress={shareDailyTasks}
        />

        <View className='mt-5'>
          <ProgressCard {...progress} />
        </View>

        <View className='mt-6'>
          <SectionHeader title='Categories' />
          <View className='mt-3.5'>
            <CategoryGrid
              items={categorySummaries}
              onCategoryPress={() => {}}
            />
          </View>
        </View>

        <View className='mt-6'>
          <SectionHeader title='Upcoming Tasks' />
          <View className='mt-1'>
            {upcoming.length === 0 ? (
              <View className='items-center gap-1 py-6'>
                <Text className='text-[15px] font-semibold text-ink'>
                  You&apos;re all caught up
                </Text>
                <Text className='text-xs font-medium text-muted'>
                  Tap + to add a task for today.
                </Text>
              </View>
            ) : (
              upcoming.map((task, i) => (
                <View
                  key={task.id}
                  className={i > 0 ? 'border-t border-line' : ''}
                >
                  <TaskRow
                    task={task}
                    category={getCategory(task.categoryId)}
                    onToggle={() => toggleTask(task.id)}
                  />
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>

      <AddFab onPress={() => router.push('/add-task')} />
    </View>
  );
}
