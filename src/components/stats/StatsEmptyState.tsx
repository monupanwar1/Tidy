import { TrendingUp } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';

export function StatsEmptyState() {
  const primary = useColorToken('--color-primary', '#4338ca');

  return (
    <View className='flex-1 items-center justify-center gap-2 pb-24 pt-16'>
      <View className='h-16 w-16 items-center justify-center rounded-full bg-primary-soft'>
        <TrendingUp size={28} color={primary} />
      </View>
      <Text className='mt-2 text-[17px] font-bold text-ink'>No stats yet</Text>
      <Text className='text-center text-sm text-muted'>
        Add and complete a few tasks, and your progress will show up here.
      </Text>
    </View>
  );
}
