import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppData } from '../../context/AppDataContext';
import { useRouter } from 'expo-router';

export default function NotificationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data, markNotificationRead, clearNotifications } = useAppData();
  const { notifications } = data;

  const renderItem = ({ item }: { item: typeof notifications[0] }) => (
    <Pressable
      onPress={() => {
        if (!item.readAt) markNotificationRead(item.id);
      }}
      className="flex-row items-center justify-between py-3 border-b border-line px-4"
    >
      <View>
        <Text className="text-ink font-medium">{item.title}</Text>
        {item.body ? (
          <Text className="text-muted text-sm">{item.body}</Text>
        ) : null}
      </View>
      {!item.readAt && (
        <View className="w-2 h-2 bg-primary rounded-full" />
      )}
    </Pressable>
  );

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: '#fff' }}>
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-line">
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <Text className="text-primary font-bold">Back</Text>
        </Pressable>
        <Text className="text-ink font-semibold text-lg">Notifications</Text>
        <Pressable onPress={clearNotifications} accessibilityLabel="Clear all">
          <Text className="text-primary">Clear</Text>
        </Pressable>
      </View>
      {notifications.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted">No notifications</Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}
