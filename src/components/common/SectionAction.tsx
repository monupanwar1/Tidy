import type { LucideIcon } from 'lucide-react-native';
import { Pressable, Text } from 'react-native';

import { hapticLight } from '@/utils/haptics';
import { Icon } from './Icon';

type Props = {
  label: string;
  icon: LucideIcon;
  onPress: () => void;
  accessibilityLabel?: string;
};

/** A compact pill action that sits on the right of a SectionHeader. */
export function SectionAction({
  label,
  icon,
  onPress,
  accessibilityLabel,
}: Props) {
  return (
    <Pressable
      onPress={() => {
        hapticLight();
        onPress();
      }}
      hitSlop={8}
      accessibilityRole='button'
      accessibilityLabel={accessibilityLabel ?? label}
      className='min-h-[36px] flex-row items-center gap-1.5 rounded-full border border-line bg-card px-3 active:opacity-75'
    >
      <Icon icon={icon} size={14} color='--color-primary' />
      <Text className='text-xs font-semibold text-primary'>{label}</Text>
    </Pressable>
  );
}
