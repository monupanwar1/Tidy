import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Button, type ButtonVariant } from './Button';

type DialogProps = {
  visible: boolean;
  title: string;
  message?: string;
  cancelLabel?: string;
  confirmLabel: string;
  confirmVariant?: Extract<ButtonVariant, 'primary' | 'destructive'>;
  confirmDisabled?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  children?: ReactNode;
};

/** Centered confirmation or prompt dialog replacing system alerts. */
export function Dialog({
  visible,
  title,
  message,
  cancelLabel = 'Cancel',
  confirmLabel,
  confirmVariant = 'primary',
  confirmDisabled = false,
  onCancel,
  onConfirm,
  children,
}: DialogProps) {
  return (
    <Modal
      transparent
      statusBarTranslucent
      animationType='fade'
      visible={visible}
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className='flex-1 items-center justify-center px-6'
      >
        <Pressable
          accessibilityLabel='Dismiss dialog'
          onPress={onCancel}
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: 'rgba(15, 23, 42, 0.45)' },
          ]}
        />
        <View
          accessibilityViewIsModal
          className='w-full max-w-sm gap-4 rounded-[20px] border border-line bg-card p-6'
        >
          <View className='gap-1.5'>
            <Text className='text-lg font-bold text-ink'>{title}</Text>
            {message ? (
              <Text className='text-sm leading-5 text-muted'>{message}</Text>
            ) : null}
          </View>

          {children}

          <View className='flex-row gap-3 pt-1'>
            <View className='flex-1'>
              <Button
                label={cancelLabel}
                variant='secondary'
                onPress={onCancel}
              />
            </View>
            <View className='flex-1'>
              <Button
                label={confirmLabel}
                variant={confirmVariant}
                disabled={confirmDisabled}
                onPress={onConfirm}
              />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
