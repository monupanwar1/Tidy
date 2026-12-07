import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import NotificationSync from '@/components/common/NotificationSync';
import { SaveErrorBanner } from '@/components/common/SaveErrorBanner';
import { StorageGate } from '@/components/common/StorageGate';
import ThemeSync from '@/components/common/ThemeSync';
import { AppDataProvider } from '@/context/AppDataContext';
import { ToastProvider } from '@/context/ToastContext';

import '../../global.css';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppDataProvider>
          <ThemeSync />
          <NotificationSync />

          <ToastProvider>
            <StorageGate>
              <View className='flex-1 bg-canvas'>
                <SaveErrorBanner />

                <Stack
                  screenOptions={{
                    headerShown: false,
                    contentStyle: {
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  <Stack.Screen name='(tabs)' />
                  <Stack.Screen
                    name='add-task'
                    options={{
                      presentation: 'transparentModal',
                      animation: 'fade',
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen name='notifications' />
                  <Stack.Screen name='about' options={{ title: 'About' }} />
                </Stack>
              </View>
            </StorageGate>
          </ToastProvider>
        </AppDataProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
