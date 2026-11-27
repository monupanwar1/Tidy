import { TriangleAlert } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { useAppData } from '../../context/AppDataContext';
import { useColorToken } from '../../hooks/useColorToken';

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
  const danger = useColorToken('--color-danger', '#b91c1c');
  return (
    <View className='flex-1 items-center justify-center gap-3 bg-canvas px-8'>
      <View className='h-14 w-14 items-center justify-center rounded-full bg-[#fee2e2]'>
        <TriangleAlert size={26} color={danger} />
      </View>
      <Text className='text-center text-xl font-extrabold text-ink'>
        {title}
      </Text>
      <Text className='text-center text-[15px] text-muted'>{message}</Text>
      <Pressable
        accessibilityRole='button'
        onPress={onAction}
        className='mt-2 min-h-12 items-center justify-center rounded-xl bg-primary px-6 active:opacity-80'
      >
        <Text className='text-[15px] font-bold text-white'>{action}</Text>
      </Pressable>
    </View>
  );
}

/** Shows loading, load-error and "we recovered your data" states, then the app. */
export function StorageGate({ children }: { children: ReactNode }) {
  const { status, loadError, recovered, reload, acknowledgeRecovery } =
    useAppData();
  const primary = useColorToken('--color-primary', '#4338ca');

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

  return <>{children}</>;
}
