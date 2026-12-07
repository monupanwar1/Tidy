import type { LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { useColorToken } from '@/hooks/useColorToken';
import { Button } from './Button';

type EmptyStateProps = {
  icon: LucideIcon;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** Minimal empty state: one simple icon, one line of text, and an optional primary button. */
export function EmptyState({
  icon: Icon,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const primary = useColorToken('--color-primary', '#5B4BDB');

  return (
    <View className='flex-1 items-center justify-center gap-4 px-8 py-12'>
      <View className='h-14 w-14 items-center justify-center rounded-full bg-primary-soft'>
        <Icon size={24} color={primary} />
      </View>
      <Text className='text-center text-[15px] font-medium text-muted'>
        {message}
      </Text>
      {actionLabel && onAction ? (
        <View className='pt-1'>
          <Button label={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}
