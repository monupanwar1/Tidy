import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

type Props = { title: string; actions?: ReactNode };

export function SectionHeader({ title, actions }: Props) {
  return (
    <View className='flex-row items-center justify-between'>
      <Text className='text-lg font-bold text-ink' accessibilityRole='header'>
        {title}
      </Text>
      {actions ? (
        <View className='flex-row items-center gap-2'>{actions}</View>
      ) : null}
    </View>
  );
}
