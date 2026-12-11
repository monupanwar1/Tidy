import { useRouter } from 'expo-router';
import { CalendarCheck2 } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CategoryGrid } from '@/components/categories/CategoryGrid';
import { AddFab } from '@/components/common/AddFab';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import { SectionHeader } from '@/components/common/SectionHeader';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ProgressCard } from '@/components/home/ProgressCard';
import { ShareScheduleModal } from '@/components/home/ShareScheduleModal';
import { TaskRow } from '@/components/tasks/TaskRow';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/context/ToastContext';
import { copyText } from '@/utils/clipboard';
import { shareText } from '@/utils/sharing';
import { taskDateKey, toDateKey } from '@/utils/todoDateUtils';

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data, toggleTask, unreadNotificationCount } = useAppData();
  const { showToast } = useToast();
  const { profile, tasks, categories } = data;

  const [shareModalVisible, setShareModalVisible] = useState(false);

  const getCategory = useCallback(
    (id?: string) => categories.find((c) => c.id === id),
    [categories],
  );

  const todaysTasks = useMemo(() => {
    const todayKey = toDateKey(new Date());
    return tasks.filter((t) => taskDateKey(t) === todayKey);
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

  const handleCopySchedule = async () => {
    setShareModalVisible(false);
    try {
      await copyText(getDailySchedule());
      showToast({ message: 'Schedule copied to clipboard' });
    } catch {
      showToast({ message: 'Could not copy schedule' });
    }
  };

  const handleShareSchedule = async () => {
    setShareModalVisible(false);
    try {
      await shareText(getDailySchedule(), 'My Daily Schedule');
    } catch {
      showToast({ message: 'Could not share schedule' });
    }
  };

  return (
    <View className='flex-1 bg-canvas' style={{ paddingTop: insets.top }}>
      <ScrollView
        contentContainerClassName='flex-grow px-5 pt-4 pb-28'
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader
          name={profile.name}
          hasUnread={hasUnreadNotifications}
          onBellPress={() => router.push('/notifications')}
        />

        <View className='mt-5'>
          <ProgressCard {...progress} />
        </View>

        {todaysTasks.length === 0 ? (
          <View className='mt-6 flex-1 justify-center'>
            <EmptyState
              icon={CalendarCheck2}
              message='Nothing planned today'
              actionLabel='Add a task'
              onAction={() => router.push('/add-task')}
            />
          </View>
        ) : (
          <>
            <View className='mt-6'>
              <SectionHeader
                title='Up next'
                onSeeAll={() => router.push('/(tabs)/todos')}
              />
              {upcoming.length > 0 ? (
                <View className='mt-3 rounded-[20px] border border-line bg-card px-4'>
                  {upcoming.map((task, i) => (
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
                  ))}
                </View>
              ) : null}
            </View>

            <View className='mt-6'>
              <SectionHeader title='Categories' />
              <View className='mt-3'>
                <CategoryGrid
                  items={categorySummaries}
                  onCategoryPress={() => router.push('/(tabs)/todos')}
                />
              </View>
            </View>

            <View className='mt-6 items-center'>
              <Button
                label='Share schedule'
                variant='text'
                onPress={() => setShareModalVisible(true)}
              />
            </View>
          </>
        )}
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
