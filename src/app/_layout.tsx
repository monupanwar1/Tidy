import { StorageGate } from '@/components/common/StorageGate';
import { AppDataProvider } from '@/context/AppDataContext';
import { Stack } from 'expo-router';
import '../../global.css';
import NotificationSync from '@/components/common/NotificationSync';
import ThemeSync from '@/components/common/ThemeSync';

export default function RootLayout() {
  return (
    <AppDataProvider>
      {/* ThemeSync and NotificationSync must be inside the provider so useAppData works */}
      <ThemeSync />
      <NotificationSync />
      <StorageGate>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="about" options={{ title: 'About' }} />
        </Stack>
      </StorageGate>
    </AppDataProvider>
  );
}
