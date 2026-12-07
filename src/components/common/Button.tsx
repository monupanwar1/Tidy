import { Pressable, Text } from 'react-native';

import { hapticLight } from '@/utils/haptics';

export type ButtonVariant = 'primary' | 'secondary' | 'text' | 'destructive';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  fullWidth?: boolean;
  accessibilityLabel?: string;
};

const CONTAINER_STYLES: Record<ButtonVariant, string> = {
  primary: 'min-h-[52px] rounded-[14px] bg-primary px-5',
  secondary: 'min-h-[52px] rounded-[14px] border border-line bg-transparent px-5',
  text: 'min-h-[44px] rounded-[14px] bg-transparent px-3',
  destructive: 'min-h-[52px] rounded-[14px] bg-danger-soft px-5',
};

const TEXT_STYLES: Record<ButtonVariant, string> = {
  primary: 'text-[15px] font-bold text-white',
  secondary: 'text-[15px] font-semibold text-ink',
  text: 'text-[15px] font-semibold text-primary-text',
  destructive: 'text-[15px] font-bold text-danger-text',
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  fullWidth = false,
  accessibilityLabel,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => {
        hapticLight();
        onPress();
      }}
      className={`items-center justify-center active:opacity-75 ${CONTAINER_STYLES[variant]} ${
        fullWidth ? 'w-full' : ''
      } ${disabled ? 'opacity-40' : ''}`}
    >
      <Text className={TEXT_STYLES[variant]}>{label}</Text>
    </Pressable>
  );
}
