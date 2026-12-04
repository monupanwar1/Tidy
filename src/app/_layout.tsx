import NotificationSync from '@/components/common/NotificationSync';
import { StorageGate } from '@/components/common/StorageGate';
import ThemeSync from '@/components/common/ThemeSync';
import { AppDataProvider } from '@/context/AppDataContext';

import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';

import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import '../../global.css';
import PatternBackground from '@/components/common/PatternBackground';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const colorScheme = useColorScheme();

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <AppDataProvider>
        <ThemeSync />
        <NotificationSync />

        <StorageGate>
          <View
            style={{
              flex: 1,
              backgroundColor: colorScheme === 'dark' ? '#11101B' : '#F7F6FB',
            }}
          >
            <PatternBackground />

            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: {
                  backgroundColor: 'transparent',
                },
              }}
            >
              <Stack.Screen name='(tabs)' />
              <Stack.Screen name='about' options={{ title: 'About' }} />
            </Stack>
          </View>
        </StorageGate>
      </AppDataProvider>
    </SafeAreaProvider>
  );
}
