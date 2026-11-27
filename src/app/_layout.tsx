import { StorageGate } from '@/components/common/StorageGate';
import { AppDataProvider } from '@/context/AppDataContext';
import { Stack } from 'expo-router';
import '../../global.css';

export default function RootLayout() {
  return (
    <AppDataProvider>
      <StorageGate>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name='(tabs)' />
          <Stack.Screen name='about' options={{ title: 'About' }} />
        </Stack>
      </StorageGate>
    </AppDataProvider>
  );
}
