import { Plus } from 'lucide-react-native';
import { Pressable } from 'react-native';
import { hapticMedium } from '../../utils/haptics';
import { Icon } from './Icon';

type Props = { onPress?: () => void };

export function AddFab({ onPress }: Props) {
  return (
    <Pressable
      onPress={() => {
        hapticMedium();
        onPress?.();
      }}
      accessibilityRole='button'
      accessibilityLabel='Add task'
      className='absolute bottom-5 right-5 h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg active:opacity-80'
    >
      <Icon icon={Plus} size={28} strokeWidth={2.5} color='white' />
    </Pressable>
  );
}
