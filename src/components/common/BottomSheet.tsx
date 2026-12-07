import { useMemo, type ReactNode } from 'react';
import {
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from './Button';

type BottomSheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  doneLabel?: string;
  onDone?: () => void;
  doneDisabled?: boolean;
  showCancel?: boolean;
  children: ReactNode;
};

/** Bottom sheet with rounded top corners, grab handle, dimmed backdrop, and swipe-down to close. */
export function BottomSheet({
  visible,
  title,
  onClose,
  doneLabel,
  onDone,
  doneDisabled = false,
  showCancel = false,
  children,
}: BottomSheetProps) {
  const insets = useSafeAreaInsets();

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) => gesture.dy > 8,
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dy > 50 || gesture.vy > 0.5) {
            onClose();
          }
        },
      }),
    [onClose],
  );

  return (
    <Modal
      transparent
      statusBarTranslucent
      animationType='slide'
      visible={visible}
      onRequestClose={onClose}
    >
      <View className='flex-1 justify-end'>
        <Pressable
          accessibilityLabel='Close sheet'
          onPress={onClose}
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: 'rgba(15, 23, 42, 0.45)' },
          ]}
        />
        <View
          accessibilityViewIsModal
          className='gap-4 rounded-t-[24px] border-t border-line bg-card px-5 pt-3'
          style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}
        >
          <View {...panResponder.panHandlers} className='items-center gap-3 pb-1'>
            <View className='h-1 w-10 rounded-full bg-line' />
            <Text className='text-center text-lg font-bold text-ink'>
              {title}
            </Text>
          </View>

          {children}

          {showCancel || onDone ? (
            <View className='gap-2 pt-1'>
              {showCancel ? (
                <Button label='Cancel' variant='text' onPress={onClose} />
              ) : null}
              {onDone ? (
                <Button
                  label={doneLabel ?? 'Done'}
                  variant='primary'
                  disabled={doneDisabled}
                  onPress={onDone}
                  fullWidth
                />
              ) : null}
            </View>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}
