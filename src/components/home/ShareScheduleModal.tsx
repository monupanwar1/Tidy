import { View } from 'react-native';

import { BottomSheet } from '../common/BottomSheet';
import { Button } from '../common/Button';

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
    <BottomSheet
      visible={visible}
      title='Share schedule'
      onClose={onClose}
      showCancel
    >
      <View className='gap-3'>
        <Button label='Share via...' variant='primary' onPress={onShare} fullWidth />
        <Button
          label='Copy to clipboard'
          variant='secondary'
          onPress={onCopy}
          fullWidth
        />
      </View>
    </BottomSheet>
  );
}
