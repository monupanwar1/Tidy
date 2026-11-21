import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

type IconName = keyof typeof Ionicons.glyphMap;

// Edit these two lines to make the screen yours
const APP_NAME = 'Todo App';
const DEVELOPER = 'Your Name';

const stack = [
  'Expo',
  'React Native',
  'Expo Router',
  'TypeScript',
  'Uniwind',
  'Tailwind CSS v4',
];

const features: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'checkmark-done',
    title: 'Organize your day',
    text: 'Add, finish and delete tasks in seconds.',
  },
  {
    icon: 'pricetags-outline',
    title: 'Categories',
    text: 'Group tasks into Work, Personal and Study.',
  },
  {
    icon: 'phone-portrait-outline',
    title: 'One codebase',
    text: 'Runs on web, Android and iOS from the same code.',
  },
];

const links: { label: string; url: string }[] = [
  { label: 'Expo documentation', url: 'https://docs.expo.dev' },
  { label: 'React Native documentation', url: 'https://reactnative.dev' },
  { label: 'Uniwind documentation', url: 'https://docs.uniwind.dev' },
];

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View className='min-h-[52px] flex-row items-center justify-between border-b border-line px-4 last:border-b-0'>
      <Text className='text-[15px] text-muted'>{label}</Text>
      <Text className='text-[15px] font-semibold text-ink'>{value}</Text>
    </View>
  );
}

export default function About() {
  const router = useRouter();

  const version = Constants.expoConfig?.version ?? '1.0.0';
  const sdk = Constants.expoConfig?.sdkVersion?.split('.')[0] ?? '—';
  const platform =
    Platform.OS === 'web' ? 'Web' : Platform.OS === 'ios' ? 'iOS' : 'Android';

  return (
    <ScrollView
      className='flex-1 bg-canvas'
      contentContainerStyle={{
        gap: 20,
        paddingHorizontal: 20,
        paddingBottom: 40,
        paddingTop: 32,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Logo and name */}
      <View className='items-center gap-3'>
        <View className='h-24 w-24 items-center justify-center rounded-[28px] bg-primary'>
          <Ionicons name='checkmark-done' size={52} color='#ffffff' />
        </View>
        <View className='items-center gap-1'>
          <Text className='text-[28px] font-extrabold text-ink'>
            {APP_NAME}
          </Text>
          <Text className='text-sm text-muted'>
            Simple, fast task management
          </Text>
        </View>
        <View className='rounded-full bg-primary-soft px-3 py-1'>
          <Text className='text-xs font-semibold text-primary'>
            Version {version}
          </Text>
        </View>
      </View>

      {/* Features */}
      <Text className='text-[17px] font-bold text-ink'>What it does</Text>
      <View className='gap-3'>
        {features.map((f) => (
          <View
            key={f.title}
            className='flex-row items-center gap-3.5 rounded-[18px] border border-line bg-card p-3.5'
          >
            <View className='h-10 w-10 items-center justify-center rounded-xl bg-primary-soft'>
              <Ionicons name={f.icon} size={20} color='#4338ca' />
            </View>
            <View className='flex-1 gap-0.5'>
              <Text className='text-[15px] font-bold text-ink'>{f.title}</Text>
              <Text className='text-[13px] text-muted'>{f.text}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Built with */}
      <Text className='text-[17px] font-bold text-ink'>Built with</Text>
      <View className='flex-row flex-wrap gap-2'>
        {stack.map((s) => (
          <View
            key={s}
            className='rounded-full border border-line bg-card px-3.5 py-2'
          >
            <Text className='text-[13px] font-semibold text-ink'>{s}</Text>
          </View>
        ))}
      </View>

      {/* App info */}
      <Text className='text-[17px] font-bold text-ink'>App info</Text>
      <View className='overflow-hidden rounded-[18px] border border-line bg-card'>
        <InfoRow label='Version' value={version} />
        <InfoRow label='Running on' value={platform} />
        <InfoRow label='Expo SDK' value={sdk} />
        <InfoRow label='Developer' value={DEVELOPER} />
      </View>

      {/* Links */}
      <Text className='text-[17px] font-bold text-ink'>Learn more</Text>
      <View className='overflow-hidden rounded-[18px] border border-line bg-card'>
        {links.map((l) => (
          <Pressable
            key={l.url}
            accessibilityRole='link'
            className='min-h-[52px] flex-row items-center justify-between border-b border-line px-4 active:bg-canvas'
            onPress={() => Linking.openURL(l.url)}
          >
            <Text className='text-[15px] font-medium text-ink'>{l.label}</Text>
            <Ionicons name='open-outline' size={18} color='#5b6270' />
          </Pressable>
        ))}
      </View>

      <Pressable
        className='min-h-[52px] items-center justify-center rounded-2xl bg-primary'
        onPress={() => router.back()}
      >
        <Text className='text-base font-bold text-white'>Go back</Text>
      </Pressable>

      <Text className='text-center text-xs text-muted'>
        Made with React Native
      </Text>
    </ScrollView>
  );
}
