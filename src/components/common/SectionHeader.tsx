import { ArrowRight } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Icon } from './Icon';

type Props = { title: string; onSeeAll?: () => void };

export function SectionHeader({ title, onSeeAll }: Props) {
  return (
    <View className='flex-row items-center justify-between'>
      <Text className='text-lg font-bold text-ink' accessibilityRole='header'>
        {title}
      </Text>
      {onSeeAll ? (
        <Pressable
          onPress={onSeeAll}
          hitSlop={10}
          className='flex-row items-center gap-1'
          accessibilityRole='button'
          accessibilityLabel={`See all ${title.toLowerCase()}`}
        >
          <Text className='text-sm font-semibold text-primary'>See all</Text>
          <Icon icon={ArrowRight} size={14} color='--color-primary' />
        </Pressable>
      ) : null}
    </View>
  );
}
