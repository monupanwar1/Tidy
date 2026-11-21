import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

type IconName = keyof typeof Ionicons.glyphMap;

// Full class names are written out so Tailwind can find them
const categories: {
  name: string;
  count: number;
  icon: IconName;
  iconColor: string;
  box: string;
}[] = [
  {
    name: 'Work',
    count: 4,
    icon: 'briefcase',
    iconColor: '#3730a3',
    box: 'bg-work-bg',
  },
  {
    name: 'Personal',
    count: 2,
    icon: 'heart',
    iconColor: '#9a3412',
    box: 'bg-personal-bg',
  },
  {
    name: 'Study',
    count: 3,
    icon: 'book',
    iconColor: '#065f46',
    box: 'bg-study-bg',
  },
];

const upNext = [
  {
    title: 'Review pull request',
    tag: 'Work',
    time: '10:30 AM',
    tagBox: 'bg-work-bg',
    tagText: 'text-work',
  },
  {
    title: 'Read React Native docs',
    tag: 'Study',
    time: '2:00 PM',
    tagBox: 'bg-study-bg',
    tagText: 'text-study',
  },
];

const DONE = 3;
const TOTAL = 5;

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

function ProgressRing({ progress }: { progress: number }) {
  const size = 88;
  const stroke = 9;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <View
      style={{ width: size, height: size }}
      className='items-center justify-center'
    >
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke='rgba(255,255,255,0.18)'
          strokeWidth={stroke}
          fill='none'
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke='#a5b4fc'
          strokeWidth={stroke}
          strokeLinecap='round'
          fill='none'
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <Text className='text-xl font-extrabold text-white'>
        {Math.round(progress * 100)}%
      </Text>
    </View>
  );
}

export default function Home() {
  const router = useRouter();
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });

  return (
    <ScrollView
      className='flex-1 bg-canvas'
      contentContainerStyle={{
        gap: 18,
        paddingHorizontal: 20,
        paddingBottom: 40,
        paddingTop: 64,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View className='flex-row items-center gap-3'>
        <View className='h-11 w-11 items-center justify-center rounded-full bg-primary'>
          <Text className='text-base font-bold text-white'>A</Text>
        </View>
        <View className='flex-1'>
          <Text className='text-[13px] text-muted'>{today}</Text>
          <Text className='text-xl font-extrabold text-ink'>
            {getGreeting()}, Aman
          </Text>
        </View>
        <Pressable
          accessibilityLabel='Notifications'
          className='h-11 w-11 items-center justify-center rounded-full border border-line bg-card'
        >
          <Ionicons name='notifications-outline' size={20} color='#0f172a' />
        </Pressable>
      </View>

      {/* Progress card */}
      <View className='flex-row items-center gap-[18px] rounded-3xl bg-primary-dark p-[22px]'>
        <ProgressRing progress={DONE / TOTAL} />
        <View className='flex-1 gap-1.5'>
          <Text className='text-xs font-semibold tracking-widest text-indigo-200'>
            TODAY'S PROGRESS
          </Text>
          <Text className='text-[19px] font-extrabold leading-6 text-white'>
            {DONE} of {TOTAL} tasks done
          </Text>
          <Pressable
            className='mt-1 min-h-11 items-center justify-center self-start rounded-xl bg-white px-4'
            onPress={() => router.push('/todos')}
          >
            <Text className='text-sm font-bold text-primary-dark'>
              Continue
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Categories */}
      <View className='flex-row items-baseline justify-between'>
        <Text className='text-[17px] font-bold text-ink'>Categories</Text>
        <Text className='text-[13px] font-semibold text-primary'>See all</Text>
      </View>
      <View className='flex-row gap-2.5'>
        {categories.map((c) => (
          <View
            key={c.name}
            className='flex-1 gap-3 rounded-[18px] border border-line bg-card p-3.5'
          >
            <View
              className={`h-9 w-9 items-center justify-center rounded-xl ${c.box}`}
            >
              <Ionicons name={c.icon} size={18} color={c.iconColor} />
            </View>
            <View>
              <Text className='text-sm font-bold text-ink'>{c.name}</Text>
              <Text className='mt-0.5 text-xs text-muted'>{c.count} tasks</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Up next */}
      <Text className='text-[17px] font-bold text-ink'>Up next</Text>
      {upNext.map((t) => (
        <View
          key={t.title}
          className='flex-row items-center gap-3 rounded-[18px] border border-line bg-card p-3.5'
        >
          <View className='h-6 w-6 rounded-lg border-2 border-[#a1a1b5]' />
          <View className='flex-1 gap-1.5'>
            <Text className='text-[15px] font-semibold text-ink'>
              {t.title}
            </Text>
            <View className='flex-row items-center gap-2'>
              <View className={`rounded-full px-2.5 py-0.5 ${t.tagBox}`}>
                <Text className={`text-[11px] font-semibold ${t.tagText}`}>
                  {t.tag}
                </Text>
              </View>
              <Ionicons name='time-outline' size={13} color='#5b6270' />
              <Text className='text-xs text-muted'>{t.time}</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
