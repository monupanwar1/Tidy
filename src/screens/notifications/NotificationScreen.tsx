import { useRouter } from 'expo-router';
import { Bell, ChevronLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Dialog } from '@/components/common/Dialog';
import { EmptyState } from '@/components/common/EmptyState';
import { SwipeToDeleteRow } from '@/components/common/SwipeToDeleteRow';
import { useAppData } from '@/context/AppDataContext';
import { useColorToken } from '@/hooks/useColorToken';
import { hapticLight, hapticMedium } from '@/utils/haptics';

export default function NotificationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const ink = useColorToken('--color-ink', '#17152B');
  const [clearOpen, setClearOpen] = useState(false);

  const {
    data,
    markNotificationRead,
    deleteNotification,
    clearNotifications,
  } = useAppData();

  const { notifications } = data;

  const confirmClearAll = () => {
    setClearOpen(false);
    hapticMedium();
    clearNotifications();
  };

  const renderItem = ({ item }: { item: (typeof notifications)[0] }) => {
    const unread = !item.readAt;
    return (
      <SwipeToDeleteRow onDelete={() => deleteNotification(item.id)}>
        <Pressable
          onPress={() => {
            hapticLight();
            if (unread) {
              markNotificationRead(item.id);
            }
          }}
          className={`flex-row items-center justify-between gap-3 rounded-[16px] border border-line px-4 py-3.5 active:opacity-80 ${
            unread ? 'bg-primary-soft' : 'bg-card'
          }`}
        >
          <View className='flex-1 gap-0.5'>
            <Text className='text-[15px] font-semibold text-ink'>
              {item.title}
            </Text>
            {item.body ? (
              <Text className='text-sm text-muted' numberOfLines={1}>
                {item.body}
              </Text>
            ) : null}
            <Text className='mt-0.5 text-xs text-muted'>
              {new Date(item.createdAt).toLocaleString()}
            </Text>
          </View>

          {unread ? (
            <View className='h-2.5 w-2.5 rounded-full bg-primary' />
          ) : null}
        </Pressable>
      </SwipeToDeleteRow>
    );
  };

  return (
    <View className='flex-1 bg-canvas' style={{ paddingTop: insets.top }}>
      <View className='flex-row items-center justify-between border-b border-line px-4 py-3'>
        <Pressable
          onPress={() => {
            hapticLight();
            router.back();
          }}
          accessibilityRole='button'
          accessibilityLabel='Back'
          hitSlop={10}
          className='h-11 w-11 items-center justify-center rounded-full active:opacity-70'
        >
          <ChevronLeft size={24} color={ink} />
        </Pressable>

        <Text className='text-lg font-bold text-ink'>Notifications</Text>

        <Pressable
          onPress={() => {
            if (notifications.length === 0) return;
            hapticLight();
            setClearOpen(true);
          }}
          accessibilityRole='button'
          accessibilityLabel='Clear all'
          disabled={notifications.length === 0}
          hitSlop={10}
          className={`min-h-11 justify-center px-2 ${
            notifications.length === 0 ? 'opacity-40' : 'active:opacity-70'
          }`}
        >
          <Text className='text-sm font-semibold text-primary-text'>
            Clear all
          </Text>
        </Pressable>
      </View>

      {notifications.length === 0 ? (
        <EmptyState icon={Bell} message="You're all caught up" />
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View className='h-2.5' />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
        />
      )}

      <Dialog
        visible={clearOpen}
        title='Clear all notifications?'
        message='All notifications in your inbox will be removed.'
        cancelLabel='Cancel'
        confirmLabel='Clear all'
        confirmVariant='destructive'
        onCancel={() => setClearOpen(false)}
        onConfirm={confirmClearAll}
      />
    </View>
  );
}
