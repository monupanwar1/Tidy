import { Copy, Share2, X } from 'lucide-react-native';
import { Modal, Pressable, Text, View } from 'react-native';

import { hapticLight } from '../../utils/haptics';
import { Icon } from '../common/Icon';

type Props = {
  visible: boolean;
  onClose: () => void;
  onCopy: () => void;
  onShare: () => void;
};

export function ShareScheduleModal({
  visible,
  onClose,
  onCopy,
  onShare,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={onClose}
    >
      <View className='flex-1 items-center justify-center bg-black/40 px-8'>
        <View className='w-full rounded-2xl border border-line bg-card p-5'>
          <View className='mb-5 flex-row items-center justify-between'>
            <Text className='text-lg font-bold text-ink'>Daily Schedule</Text>

            <Pressable onPress={onClose} hitSlop={10}>
              <Icon icon={X} size={21} color='--color-muted' />
            </Pressable>
          </View>

          <Pressable
            onPress={() => {
              hapticLight();
              onCopy();
            }}
            className='mb-3 min-h-12 flex-row items-center gap-3 rounded-xl bg-primary px-4 active:opacity-80'
          >
            <Icon icon={Copy} size={19} color='#ffffff' />
            <Text className='font-semibold text-white'>Copy Schedule</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              hapticLight();
              onShare();
            }}
            className='min-h-12 flex-row items-center gap-3 rounded-xl border border-line bg-canvas px-4 active:opacity-80'
          >
            <Icon icon={Share2} size={19} color='--color-primary-text' />
            <Text className='font-semibold text-primary-text'>
              Share Schedule
            </Text>
          </Pressable>

          <Pressable onPress={onClose} className='mt-4 items-center py-2'>
            <Text className='text-sm font-medium text-muted'>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
