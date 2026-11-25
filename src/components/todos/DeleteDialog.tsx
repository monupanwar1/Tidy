import { Trash2 } from 'lucide-react-native';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';

type DeleteDialogProps = {
  visible: boolean;
  taskTitle: string;
  onCancel: () => void;
  onConfirm: () => void;
};

// A custom dialog instead of Alert, because Alert does not work on web.
export function DeleteDialog({
  visible,
  taskTitle,
  onCancel,
  onConfirm,
}: DeleteDialogProps) {
  const danger = useColorToken('--color-danger', '#b91c1c');

  return (
    <Modal
      transparent
      statusBarTranslucent
      animationType='fade'
      visible={visible}
      onRequestClose={onCancel}
    >
      <View className='flex-1 items-center justify-center px-8'>
        <Pressable
          accessibilityLabel='Dismiss'
          onPress={onCancel}
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: 'rgba(15, 23, 42, 0.5)' },
          ]}
        />
        <View
          accessibilityViewIsModal
          className='w-full max-w-sm gap-4 rounded-3xl bg-card p-6'
        >
          <View className='h-12 w-12 items-center justify-center rounded-full bg-[#fee2e2]'>
            <Trash2 size={22} color={danger} />
          </View>
          <View className='gap-1.5'>
            <Text className='text-xl font-extrabold text-ink'>
              Delete this task?
            </Text>
            <Text className='text-[15px] text-muted' numberOfLines={3}>
              “{taskTitle}” will be removed from your list.
            </Text>
          </View>
          <View className='flex-row gap-3'>
            <Pressable
              accessibilityRole='button'
              onPress={onCancel}
              className='min-h-12 flex-1 items-center justify-center rounded-xl border border-line bg-canvas active:opacity-70'
            >
              <Text className='text-[15px] font-bold text-ink'>Cancel</Text>
            </Pressable>
            <Pressable
              accessibilityRole='button'
              onPress={onConfirm}
              className='min-h-12 flex-1 items-center justify-center rounded-xl bg-danger active:opacity-80'
            >
              <Text className='text-[15px] font-bold text-white'>Delete</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
