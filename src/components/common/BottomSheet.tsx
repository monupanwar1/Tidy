import type { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

type BottomSheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/** A simple modal sheet that works on web and phones. */
export function BottomSheet({
  visible,
  title,
  onClose,
  children,
}: BottomSheetProps) {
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
          accessibilityLabel='Close'
          onPress={onClose}
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: 'rgba(15, 23, 42, 0.5)' },
          ]}
        />
        <View
          accessibilityViewIsModal
          className='gap-4 rounded-t-3xl bg-card px-5 pb-8 pt-3'
        >
          <View className='h-1 w-10 self-center rounded-full bg-line' />
          <Text className='text-lg font-extrabold text-ink'>{title}</Text>
          {children}
        </View>
      </View>
    </Modal>
  );
}
