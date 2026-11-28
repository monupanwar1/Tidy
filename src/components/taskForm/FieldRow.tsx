import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, Text } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';

type FieldRowProps = {
  icon: LucideIcon;
  label: string; // spoken label, e.g. "Date"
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
  const accent = useColorToken('--color-primary-text', '#4338ca');
  const muted = useColorToken('--color-muted', '#5b6270');

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={`${label}: ${value}`}
      onPress={onPress}
      className='min-h-[52px] flex-row items-center gap-3 rounded-xl border border-line bg-card px-3.5 active:opacity-70'
    >
      <Icon size={20} color={accent} />
      <Text
        className={`flex-1 text-[15px] ${isPlaceholder ? 'text-muted' : 'text-ink'}`}
      >
        {value}
      </Text>
      <ChevronRight size={18} color={muted} />
    </Pressable>
  );
}
