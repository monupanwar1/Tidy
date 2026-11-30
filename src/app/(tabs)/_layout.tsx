import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import { useColorToken } from '@/hooks/useColorToken';
import { hapticSelection } from '@/utils/haptics';

export default function TabLayout() {
  const cardBg = useColorToken('--color-card', '#ffffff');
  const borderLine = useColorToken('--color-line', '#e8e8ef');
  const activeColor = useColorToken('--color-primary-text', '#4338ca');
  const inactiveColor = useColorToken('--color-muted', '#5b6270');

  return (
    <Tabs
      screenListeners={{
        tabPress: () => hapticSelection(),
      }}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarStyle: {
          backgroundColor: cardBg,
          borderTopColor: borderLine,
        },
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />

      <Tabs.Screen
        name='todos'
        options={{
          title: 'Todos',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? 'checkbox' : 'checkbox-outline'}
              size={size}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />

      <Tabs.Screen
        name='stats'
        options={{
          title: 'Stats',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? 'bar-chart' : 'bar-chart-outline'}
              size={size}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />

      <Tabs.Screen
        name='profile'
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              size={size}
              color={focused ? activeColor : inactiveColor}
            />
          ),
        }}
      />
    </Tabs>
  );
}
