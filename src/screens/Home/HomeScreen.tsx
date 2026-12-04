import { Alert, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CategoryGrid } from '@/components/categories/CategoryGrid';
import { AddFab } from '@/components/common/AddFab';
import { SectionHeader } from '@/components/common/SectionHeader';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ProgressCard } from '@/components/home/ProgressCard';
import { ShareScheduleModal } from '@/components/home/ShareScheduleModal';
import { TaskRow } from '@/components/tasks/TaskRow';
import { useAppData } from '@/context/AppDataContext'; // added import
import { copyText } from '@/utils/clipboard';
import { shareText } from '@/utils/sharing';
import { useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { isSameDay } from '../../utils/dateUtils';

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data, toggleTask, unreadNotificationCount } = useAppData();
  const { profile, tasks, categories } = data;

  const [shareModalVisible, setShareModalVisible] = useState(false);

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

  const getDailySchedule = () => {
    const now = new Date();

    const completed = todaysTasks.filter((task) =>
      Boolean(task.completedAt),
    ).length;

    const pending = todaysTasks.length - completed;

    const formattedDate = now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });

    const taskList = todaysTasks
      .map(
        (task, index) =>
          `${index + 1}. ${task.title} [${task.completedAt ? 'Completed' : 'Pending'}]`,
      )
      .join('\n');

    return [
      'MY DAILY SCHEDULE',
      formattedDate,
      '',
      `Total tasks: ${todaysTasks.length}`,
      `Completed: ${completed}`,
      `Pending: ${pending}`,
      '',
      taskList || 'No tasks scheduled for this day.',
      '',
      'Shared from Tidy',
    ].join('\n');
  };

  const shareDailyTasks = () => setShareModalVisible(true);

  const handleCopySchedule = async () => {
    setShareModalVisible(false);

    try {
      await copyText(getDailySchedule());
      Alert.alert('Copied!', 'Daily schedule copied successfully.');
    } catch {
      Alert.alert('Error', 'Could not copy the schedule.');
    }
  };

  const handleShareSchedule = async () => {
    setShareModalVisible(false);

    try {
      await shareText(getDailySchedule(), 'My Daily Schedule');
    } catch {
      Alert.alert('Error', 'Could not share the schedule.');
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

      <ShareScheduleModal
        visible={shareModalVisible}
        onClose={() => setShareModalVisible(false)}
        onCopy={handleCopySchedule}
        onShare={handleShareSchedule}
      />
    </View>
  );
}
