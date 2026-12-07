import { Text, View } from 'react-native';

type StatCardProps = {
  value: string;
  label: string;
};

/** Side-by-side stat card with one big number and one small label. */
export function StatCard({ value, label }: StatCardProps) {
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      className='flex-1 gap-1 rounded-[16px] border border-line bg-card p-4'
    >
      <Text className='text-2xl font-bold text-ink'>{value}</Text>
      <Text className='text-xs font-medium text-muted'>{label}</Text>
    </View>
  );
}
