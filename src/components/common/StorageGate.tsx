import { TriangleAlert } from 'lucide-react-native';
import { useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { useAppData } from '@/context/AppDataContext';
import { MAX_NAME_LENGTH } from '@/features/profile/profileUtils';
import { useColorToken } from '@/hooks/useColorToken';

function Notice({
  title,
  message,
  action,
  onAction,
}: {
  title: string;
  message: string;
  action: string;
  onAction: () => void;
}) {
  const danger = useColorToken('--color-danger-text', '#D83D48');
  return (
    <View className='flex-1 items-center justify-center gap-3 bg-canvas px-8'>
      <View className='h-14 w-14 items-center justify-center rounded-full bg-danger-soft'>
        <TriangleAlert size={26} color={danger} />
      </View>
      <Text className='text-center text-xl font-bold text-ink'>{title}</Text>
      <Text className='text-center text-sm text-muted'>{message}</Text>
      <View className='mt-2'>
        <Button label={action} onPress={onAction} />
      </View>
    </View>
  );
}

function FirstRunWelcome() {
  const insets = useSafeAreaInsets();
  const { completeFirstRun } = useAppData();
  const [name, setName] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className='flex-1 justify-center bg-canvas px-6'
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <View className='gap-6'>
        <View className='gap-1.5'>
          <Text className='text-3xl font-bold text-ink'>Welcome to Tidy</Text>
          <Text className='text-base text-muted'>
            A calm place for your daily tasks.
          </Text>
        </View>

        <Input
          value={name}
          onChangeText={setName}
          onSubmitEditing={() => completeFirstRun(name)}
          maxLength={MAX_NAME_LENGTH}
          returnKeyType='done'
          placeholder='Your name (optional)'
          accessibilityLabel='Your name'
        />

        <View className='gap-2'>
          <Button
            label='Get started'
            variant='primary'
            onPress={() => completeFirstRun(name)}
            fullWidth
          />
          <Button
            label='Skip'
            variant='text'
            onPress={() => completeFirstRun()}
            fullWidth
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

/** Shows loading, load-error, recovery, and first-run states, then the app. */
export function StorageGate({ children }: { children: ReactNode }) {
  const {
    status,
    loadError,
    isFirstRun,
    recovered,
    reload,
    acknowledgeRecovery,
  } = useAppData();
  const primary = useColorToken('--color-primary', '#5B4BDB');

  if (status === 'loading') {
    return (
      <View className='flex-1 items-center justify-center gap-3 bg-canvas'>
        <ActivityIndicator size='large' color={primary} />
        <Text className='text-sm text-muted'>Loading your tasks</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <Notice
        title='Can’t open your data'
        message={loadError?.message ?? 'Something went wrong while loading.'}
        action='Try again'
        onAction={reload}
      />
    );
  }

  if (recovered) {
    return (
      <Notice
        title='We couldn’t read your saved data'
        message='A backup copy was kept on this device, and the app is starting fresh.'
        action='Continue'
        onAction={acknowledgeRecovery}
      />
    );
  }

  if (isFirstRun) {
    return <FirstRunWelcome />;
  }

  return <>{children}</>;
}
