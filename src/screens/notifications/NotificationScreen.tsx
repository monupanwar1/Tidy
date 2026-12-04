import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppData } from '../../context/AppDataContext';
import { hapticLight } from '../../utils/haptics';

export default function NotificationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const {
    data,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    clearNotifications,
  } = useAppData();

  const { notifications } = data;

  const handleClearAll = () => {
    if (notifications.length === 0) return;

    Alert.alert(
      'Clear notifications',
      'Are you sure you want to clear all notifications?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear all',
          style: 'destructive',
          onPress: () => {
            hapticLight();
            clearNotifications();
          },
        },
      ],
    );
  };

  const renderItem = ({ item }: { item: (typeof notifications)[0] }) => (
    <Pressable
      onPress={() => {
        hapticLight();

        if (!item.readAt) {
          markNotificationRead(item.id);
        }
      }}
      onLongPress={() => {
        Alert.alert(
          'Delete notification',
          'Do you want to delete this notification?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: () => deleteNotification(item.id),
            },
          ],
        );
      }}
      className='flex-row items-center justify-between border-b border-line px-4 py-4'
    >
      <View className='flex-1 pr-3'>
        <Text className='font-semibold text-ink'>{item.title}</Text>

        {item.body ? (
          <Text className='mt-1 text-sm text-muted'>{item.body}</Text>
        ) : null}

        <Text className='mt-1 text-xs text-muted'>
          {new Date(item.createdAt).toLocaleString()}
        </Text>
      </View>

      {!item.readAt ? (
        <View className='h-2.5 w-2.5 rounded-full bg-primary' />
      ) : null}
    </Pressable>
  );

  return (
    <View className='flex-1 bg-canvas' style={{ paddingTop: insets.top }}>
      <View className='flex-row items-center justify-between border-b border-line px-4 py-3'>
        <Pressable
          onPress={() => {
            hapticLight();
            router.back();
          }}
          accessibilityLabel='Back'
        >
          <Text className='font-bold text-primary-text'>Back</Text>
        </Pressable>

        <Text className='text-lg font-semibold text-ink'>Notifications</Text>

        <Pressable
          onPress={handleClearAll}
          accessibilityLabel='Clear all'
          disabled={notifications.length === 0}
        >
          <Text
            className={
              notifications.length > 0 ? 'text-primary-text' : 'text-muted'
            }
          >
            Clear
          </Text>
        </Pressable>
      </View>

      {notifications.length > 0 ? (
        <View className='flex-row justify-end px-4 py-3'>
          <Pressable
            onPress={() => {
              hapticLight();
              markAllNotificationsRead();
            }}
          >
            <Text className='text-sm font-semibold text-primary-text'>
              Mark all as read
            </Text>
          </Pressable>
        </View>
      ) : null}

      {notifications.length === 0 ? (
        <View className='flex-1 items-center justify-center gap-2 px-6'>
          <Text className='text-base font-semibold text-ink'>
            No notifications
          </Text>

          <Text className='text-sm text-muted'>
            Your task reminders will appear here when they are triggered.
          </Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </View>
  );
}
