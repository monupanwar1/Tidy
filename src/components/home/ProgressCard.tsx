import { Text, View } from 'react-native';
import { ProgressRing } from './ProgressRing';

type Props = { done: number; total: number; percent: number };

export function ProgressCard({ done, total, percent }: Props) {
  const summary =
    total === 0 ? 'No tasks scheduled today' : `${done} of ${total} tasks`;

  return (
    <View
      className='flex-row items-center gap-4 rounded-3xl bg-primary-soft p-4'
      accessible
      accessibilityLabel={`Today's progress, ${percent} percent. ${summary}`}
    >
      <ProgressRing percent={percent} />
      <View className='flex-1'>
        <Text className='text-[17px] font-bold text-ink'>Today&apos;s Progress</Text>
        <Text className='mt-1 text-sm text-muted'>{summary}</Text>
        <View className='mt-3 h-1.5 overflow-hidden rounded-full bg-primary/15'>
          <View
            className='h-full rounded-full bg-primary'
            style={{ width: `${percent}%` }}
          />
        </View>
      </View>
    </View>
  );
}
