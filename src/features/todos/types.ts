import type { Task } from '../../types';

export type TodoFilter = 'all' | 'active' | 'done';

export type TodoCounts = Record<TodoFilter, number>;

export type TodoSection = {
  key: 'morning' | 'afternoon' | 'evening' | 'unscheduled';
  title: string;
  data: Task[];
};
