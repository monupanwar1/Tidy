import { ClipboardList, ListChecks, Sparkles, type LucideIcon } from 'lucide-react-native';

import { EmptyState } from '@/components/common/EmptyState';
import type { TodoFilter } from '../../features/todos/types';

const COPY: Record<TodoFilter, { icon: LucideIcon; message: string }> = {
  all: {
    icon: ClipboardList,
    message: 'No tasks planned',
  },
  active: {
    icon: Sparkles,
    message: 'All tasks done',
  },
  done: {
    icon: ListChecks,
    message: 'Nothing completed yet',
  },
};

type TodosEmptyStateProps = {
  filter: TodoFilter;
  onAdd: () => void;
};

export function TodosEmptyState({ filter, onAdd }: TodosEmptyStateProps) {
  const { icon, message } = COPY[filter];

  return (
    <EmptyState
      icon={icon}
      message={message}
      actionLabel={filter === 'all' ? 'Add a task' : undefined}
      onAction={filter === 'all' ? onAdd : undefined}
    />
  );
}
