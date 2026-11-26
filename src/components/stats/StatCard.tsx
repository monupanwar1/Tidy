import type { LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';

type StatCardProps = {
  icon: LucideIcon;
  iconColor: string;
  iconBg: string; // full Tailwind class from the caller, e.g. "bg-study-bg"
  value: string;
  label: string;
  detail: string;
};

export function StatCard({
  icon: Icon,
  iconColor,
  iconBg,
  value,
  label,
  detail,
}: StatCardProps) {
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}. ${detail}`}
      className='flex-1 flex-row items-center gap-3 rounded-[18px] border border-line bg-card p-3.5'
    >
      <View
        className={`h-11 w-11 items-center justify-center rounded-full ${iconBg}`}
      >
        <Icon size={22} color={iconColor} />
      </View>
      <View className='flex-1'>
        <Text className='text-2xl font-extrabold text-ink'>{value}</Text>
        <Text className='text-xs font-semibold text-ink'>{label}</Text>
        <Text className='text-[11px] text-muted'>{detail}</Text>
      </View>
    </View>
  );
}
