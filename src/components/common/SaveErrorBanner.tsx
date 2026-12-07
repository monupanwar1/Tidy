import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppData } from '@/context/AppDataContext';
import { hapticLight } from '@/utils/haptics';

/** Small top banner shown when saving to AsyncStorage fails, with a Retry text button. */
export function SaveErrorBanner() {
  const insets = useSafeAreaInsets();
  const { saveFailed, retrySave } = useAppData();

  if (!saveFailed) return null;

  return (
    <View
      className='flex-row items-center justify-between border-b border-line bg-danger-soft px-5 py-2'
      style={{ paddingTop: insets.top + 6 }}
    >
      <Text className='flex-1 text-xs font-medium text-danger-text'>
        Could not save changes.
      </Text>
      <Pressable
        accessibilityRole='button'
        hitSlop={8}
        onPress={() => {
          hapticLight();
          retrySave();
        }}
        className='px-2 py-1 active:opacity-70'
      >
        <Text className='text-xs font-bold text-primary-text'>Retry</Text>
      </Pressable>
    </View>
  );
}
