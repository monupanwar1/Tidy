import { Pencil } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';

type ProfileAvatarProps = {
  initial: string;
  onEdit: () => void;
};

// The avatar is generated from the saved name, not an uploaded photo (build plan Feature 3).
export function ProfileAvatar({ initial, onEdit }: ProfileAvatarProps) {
  const ink = useColorToken('--color-ink', '#0f172a');

  return (
    <View className='h-24 w-24'>
      <View
        accessibilityElementsHidden
        importantForAccessibility='no-hide-descendants'
        className='h-24 w-24 items-center justify-center rounded-full bg-primary-soft'
      >
        <Text className='text-[40px] font-extrabold text-primary'>
          {initial}
        </Text>
      </View>
      <Pressable
        accessibilityRole='button'
        accessibilityLabel='Edit name'
        hitSlop={8}
        onPress={onEdit}
        className='absolute bottom-0 right-0 h-9 w-9 items-center justify-center rounded-full border border-line bg-card active:opacity-80'
      >
        <Pencil size={16} color={ink} />
      </Pressable>
    </View>
  );
}

