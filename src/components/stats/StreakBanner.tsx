import { Trophy } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';

type StreakBannerProps = {
  title: string;
  text: string;
};

export function StreakBanner({ title, text }: StreakBannerProps) {
  const accent = useColorToken('--color-personal', '#9a3412');

  return (
    <View
      accessible
      accessibilityLabel={`${title} ${text}`}
      className='flex-row items-center gap-3.5 rounded-[20px] border border-line bg-primary-soft p-4'
    >
      <View className='h-12 w-12 items-center justify-center rounded-full bg-card'>
        <Trophy size={24} color={accent} />
      </View>
      <View className='flex-1 gap-0.5'>
        <Text className='text-base font-extrabold text-ink'>{title}</Text>
        <Text className='text-[13px] text-muted'>{text}</Text>
      </View>
    </View>
  );
}
