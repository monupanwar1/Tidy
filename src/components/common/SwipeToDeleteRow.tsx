import { Trash2 } from 'lucide-react-native';
import { useMemo, useState, type ReactNode } from 'react';
import { Animated, PanResponder, View } from 'react-native';

import { useColorToken } from '@/hooks/useColorToken';
import { hapticMedium } from '@/utils/haptics';

type SwipeToDeleteRowProps = {
  onDelete: () => void;
  children: ReactNode;
};

const SWIPE_THRESHOLD = -88;

/** Swipe-left-to-delete wrapper with a soft-red delete reveal behind the row. */
export function SwipeToDeleteRow({
  onDelete,
  children,
}: SwipeToDeleteRowProps) {
  const dangerText = useColorToken('--color-danger-text', '#D83D48');
  const [translateX] = useState(() => new Animated.Value(0));

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          gesture.dx < -10 &&
          Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.5,
        onPanResponderMove: (_, gesture) => {
          if (gesture.dx < 0) {
            translateX.setValue(Math.max(gesture.dx, -140));
          }
        },
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dx <= SWIPE_THRESHOLD) {
            hapticMedium();
            Animated.timing(translateX, {
              toValue: -320,
              duration: 160,
              useNativeDriver: true,
            }).start(() => {
              translateX.setValue(0);
              onDelete();
            });
          } else {
            Animated.spring(translateX, {
              toValue: 0,
              useNativeDriver: true,
            }).start();
          }
        },
        onPanResponderTerminate: () => {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        },
      }),
    [translateX, onDelete],
  );

  return (
    <View className='relative overflow-hidden rounded-[16px]'>
      <View className='absolute inset-0 flex-row items-center justify-end bg-danger-soft pr-5'>
        <Trash2 size={20} color={dangerText} />
      </View>
      <Animated.View
        {...panResponder.panHandlers}
        style={{ transform: [{ translateX }] }}
      >
        {children}
      </Animated.View>
    </View>
  );
}
