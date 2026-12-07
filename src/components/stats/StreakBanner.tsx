import { Text, View } from 'react-native';

type StreakBannerProps = {
  text: string;
};

/** One line of encouragement, no illustration. */
export function StreakBanner({ text }: StreakBannerProps) {
  return (
    <View className='rounded-[16px] border border-line bg-card px-4 py-3.5'>
      <Text className='text-sm font-medium text-ink'>{text}</Text>
    </View>
  );
}
