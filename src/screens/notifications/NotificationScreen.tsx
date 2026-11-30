import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppData } from '../../context/AppDataContext';
import { sendTestNotification } from '../../services/notifications/localNotifications';
import { hapticLight, hapticSuccess, hapticWarning } from '../../utils/haptics';

export default function NotificationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data, markNotificationRead, clearNotifications } = useAppData();
  const { notifications, settings } = data;

  const handleTestNotification = async () => {
    const sent = await sendTestNotification(settings.notificationSoundEnabled);
    if (sent) {
      hapticSuccess();
      Alert.alert(
        'Notification Scheduled',
        'A test notification will appear in 2 seconds.',
      );
    } else {
      hapticWarning();
      Alert.alert(
        'Notifications Unavailable',
        'Please allow notifications on your mobile device to see home-screen alerts.',
      );
    }
  };

  const renderItem = ({ item }: { item: (typeof notifications)[0] }) => (
    <Pressable
      onPress={() => {
        hapticLight();
        if (!item.readAt) markNotificationRead(item.id);
      }}
      className='flex-row items-center justify-between border-b border-line px-4 py-3'
    >
      <View className='flex-1 pr-3'>
        <Text className='font-medium text-ink'>{item.title}</Text>
        {item.body ? (
          <Text className='text-sm text-muted'>{item.body}</Text>
        ) : null}
      </View>
      {!item.readAt && (
        <View className='h-2 w-2 rounded-full bg-primary' />
      )}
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
          onPress={() => {
            hapticLight();
            clearNotifications();
          }}
          accessibilityLabel='Clear all'
        >
          <Text className='text-primary-text'>Clear</Text>
        </Pressable>
      </View>
      {notifications.length === 0 ? (
        <View className='flex-1 items-center justify-center gap-4 px-6'>
          <Text className='text-muted'>No notifications</Text>
          <Pressable
            onPress={() => void handleTestNotification()}
            accessibilityRole='button'
            className='min-h-11 items-center justify-center rounded-xl bg-primary px-5 active:opacity-80'
          >
            <Text className='text-sm font-bold text-white'>
              Send Test Notification
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListFooterComponent={
            <View className='items-center pt-4'>
              <Pressable
                onPress={() => void handleTestNotification()}
                accessibilityRole='button'
                className='min-h-11 items-center justify-center rounded-xl border border-line bg-card px-5 active:opacity-80'
              >
                <Text className='text-sm font-semibold text-primary-text'>
                  Send Test Notification
                </Text>
              </Pressable>
            </View>
          }
        />
      )}
    </View>
  );
}
