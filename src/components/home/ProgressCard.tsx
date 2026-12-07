import { Text, View } from 'react-native';
import { ProgressRing } from './ProgressRing';

type Props = { done: number; total: number; percent: number };

export function ProgressCard({ done, total, percent }: Props) {
  const isAllDone = total > 0 && done === total;
  const displayPercent = isAllDone ? 100 : percent;
  const summary =
    total === 0
      ? 'No tasks planned today'
      : isAllDone
        ? 'All done for today'
        : `${done} of ${total} tasks done`;

  return (
    <View
      className='flex-row items-center gap-4 rounded-[20px] border border-line bg-card p-4'
      accessible
      accessibilityLabel={`Today's progress, ${displayPercent} percent. ${summary}`}
    >
      <ProgressRing percent={displayPercent} size={72} strokeWidth={7} />
      <Text className='flex-1 text-base font-semibold text-ink'>{summary}</Text>
    </View>
  );
}
