import { Bell } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { hapticLight } from '../../utils/haptics';
import { Icon } from '../common/Icon';

type Props = {
  name: string;
  hasUnread: boolean;
  onBellPress?: () => void;
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatTodayDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export function HomeHeader({ name, hasUnread, onBellPress }: Props) {
  const greeting = name.trim() ? `${getGreeting()}, ${name.trim()}` : getGreeting();

  return (
    <View className='flex-row items-center justify-between'>
      <View className='flex-1 pr-3'>
        <Text className='text-2xl font-bold text-ink' numberOfLines={1}>
          {greeting}
        </Text>
        <Text className='mt-0.5 text-sm text-muted'>{formatTodayDate()}</Text>
      </View>

      <Pressable
        onPress={() => {
          hapticLight();
          onBellPress?.();
        }}
        hitSlop={10}
        className='h-11 w-11 items-center justify-center rounded-full border border-line bg-card active:opacity-75'
        accessibilityRole='button'
        accessibilityLabel={
          hasUnread ? 'Notifications, unread' : 'Notifications'
        }
      >
        <Icon icon={Bell} size={20} color='--color-ink' />
        {hasUnread ? (
          <View className='absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-primary' />
        ) : null}
      </Pressable>
    </View>
  );
}
