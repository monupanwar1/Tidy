import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';

type FieldRowProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  isPlaceholder?: boolean;
  onPress: () => void;
};

export function FieldRow({
  icon: Icon,
  label,
  value,
  isPlaceholder,
  onPress,
}: FieldRowProps) {
  const accent = useColorToken('--color-primary-text', '#5B4BDB');
  const muted = useColorToken('--color-muted', '#77738C');

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={`${label}: ${value}`}
      onPress={onPress}
      className='min-h-[52px] flex-row items-center justify-between gap-3 rounded-[14px] border border-line bg-card px-3.5 active:opacity-75'
    >
      <View className='flex-row items-center gap-3'>
        <Icon size={18} color={accent} />
        <Text className='text-[15px] font-medium text-ink'>{label}</Text>
      </View>
      <View className='flex-row items-center gap-1.5'>
        <Text
          className={`text-[15px] ${isPlaceholder ? 'text-muted' : 'font-medium text-ink'}`}
        >
          {value}
        </Text>
        <ChevronRight size={18} color={muted} />
      </View>
    </Pressable>
  );
}
