import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { CheckCircle2, ChevronLeft, Smartphone, Tag } from 'lucide-react-native';
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColorToken } from '@/hooks/useColorToken';
import { hapticLight } from '@/utils/haptics';

const APP_NAME = 'Tidy';
const DEVELOPER = 'Monu Panwar';

const FEATURES = [
  { icon: CheckCircle2, text: 'Add, complete, and organize daily tasks' },
  { icon: Tag, text: 'Group tasks by Work, Study, Health, and Personal' },
  { icon: Smartphone, text: 'Offline-first with local reminders and stats' },
];

const LINKS = [
  { label: 'Expo documentation', url: 'https://docs.expo.dev' },
  { label: 'React Native documentation', url: 'https://reactnative.dev' },
  { label: 'Uniwind documentation', url: 'https://docs.uniwind.dev' },
];

function InfoRow({
  label,
  value,
  isLast = false,
}: {
  label: string;
  value: string;
  isLast?: boolean;
}) {
  return (
    <View
      className={`min-h-[52px] flex-row items-center justify-between px-4 ${
        isLast ? '' : 'border-b border-line'
      }`}
    >
      <Text className='text-[15px] text-muted'>{label}</Text>
      <Text className='text-[15px] font-semibold text-ink'>{value}</Text>
    </View>
  );
}

export default function About() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const ink = useColorToken('--color-ink', '#17152B');
  const primary = useColorToken('--color-primary-text', '#5B4BDB');

  const version = Constants.expoConfig?.version ?? '1.0.0';
  const platform =
    Platform.OS === 'web' ? 'Web' : Platform.OS === 'ios' ? 'iOS' : 'Android';

  return (
    <View className='flex-1 bg-canvas' style={{ paddingTop: insets.top }}>
      <View className='flex-row items-center justify-between border-b border-line px-4 py-3'>
        <Pressable
          onPress={() => {
            hapticLight();
            router.back();
          }}
          accessibilityRole='button'
          accessibilityLabel='Back'
          hitSlop={10}
          className='h-11 w-11 items-center justify-center rounded-full active:opacity-70'
        >
          <ChevronLeft size={24} color={ink} />
        </Pressable>
        <Text className='text-lg font-bold text-ink'>About</Text>
        <View className='w-11' />
      </View>

      <ScrollView
        contentContainerStyle={{
          gap: 24,
          paddingHorizontal: 20,
          paddingTop: 28,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Centered icon, name, version, description */}
        <View className='items-center gap-2'>
          <View className='h-20 w-20 items-center justify-center rounded-[24px] bg-primary'>
            <Ionicons name='checkmark-done' size={42} color='#ffffff' />
          </View>
          <Text className='mt-2 text-2xl font-bold text-ink'>{APP_NAME}</Text>
          <Text className='text-xs font-semibold text-muted'>
            Version {version}
          </Text>
          <Text className='text-center text-sm text-muted'>
            A calm, local-first daily planner.
          </Text>
        </View>

        {/* Info card */}
        <View className='overflow-hidden rounded-[20px] border border-line bg-card'>
          <InfoRow label='Version' value={version} />
          <InfoRow label='Platform' value={platform} />
          <InfoRow label='Developer' value={DEVELOPER} isLast />
        </View>

        {/* Short feature list with small icons */}
        <View className='gap-3 px-1'>
          {FEATURES.map((f) => {
            const FeatureIcon = f.icon;
            return (
              <View key={f.text} className='flex-row items-center gap-3'>
                <FeatureIcon size={18} color={primary} />
                <Text className='flex-1 text-sm text-ink'>{f.text}</Text>
              </View>
            );
          })}
        </View>

        {/* Plain text links */}
        <View className='gap-2 px-1'>
          {LINKS.map((l) => (
            <Pressable
              key={l.url}
              accessibilityRole='link'
              onPress={() => Linking.openURL(l.url)}
              className='py-1.5 active:opacity-70'
            >
              <Text className='text-sm font-medium text-primary-text'>
                {l.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
