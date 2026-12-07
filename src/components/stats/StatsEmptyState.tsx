import { BarChart3 } from 'lucide-react-native';

import { EmptyState } from '@/components/common/EmptyState';

export function StatsEmptyState() {
  return (
    <EmptyState
      icon={BarChart3}
      message='Complete a task to see your stats'
    />
  );
}
