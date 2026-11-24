import { Bell } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Icon } from '../common/Icon';

type Props = {
  name: string;
  hasUnread: boolean;
  onBellPress?: () => void;
};

export function HomeHeader({ name, hasUnread, onBellPress }: Props) {
  return (
    <View className='flex-row items-start justify-between'>
      <View className='flex-1 pr-3'>
        <Text className='text-3xl font-extrabold text-ink' numberOfLines={1}>
          Hello, {name}
        </Text>
        <Text className='mt-0.5 text-base font-medium text-primary'>
          Stay productive today!
        </Text>
      </View>
      <Pressable
        onPress={onBellPress}
        hitSlop={10}
        className='p-1'
        accessibilityRole='button'
        accessibilityLabel={
          hasUnread ? 'Notifications, unread' : 'Notifications'
        }
      >
        <Icon icon={Bell} size={26} color='--color-ink' />
        {hasUnread ? (
          <View className='absolute right-1 top-1 h-3 w-3 rounded-full border-2 border-canvas bg-danger' />
        ) : null}
      </Pressable>
    </View>
  );
}
