// TEMPORARY mock data for building the Home UI.
// Replaced by AsyncStorage in the data feature. Do not ship.
import { Category, Profile, Task } from '../types';

const nowIso = new Date().toISOString();

function todayAt(hours: number, minutes = 0): string {
  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d.toISOString();
}

export const MOCK_PROFILE: Profile = { name: 'Monu' };

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'work',
    name: 'Work',
    color: 'work',
    icon: 'briefcase',
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: 'study',
    name: 'Study',
    color: 'study',
    icon: 'book-open',
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: 'health',
    name: 'Health',
    color: 'health',
    icon: 'dumbbell',
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: 'personal',
    name: 'Personal',
    color: 'personal',
    icon: 'star',
    createdAt: nowIso,
    updatedAt: nowIso,
  },
];

function task(
  id: string,
  title: string,
  categoryId: string,
  hour: number,
  minute: number,
  done: boolean,
): Task {
  return {
    id,
    title,
    categoryId,
    dueAt: todayAt(hour, minute),
    completedAt: done ? nowIso : undefined,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

// 10 tasks today, 7 done -> 70%
export const MOCK_TASKS: Task[] = [
  task('t1', 'Finish project UI', 'work', 10, 0, false),
  task('t2', 'Study DSA', 'study', 14, 0, false),
  task('t3', 'Workout at gym', 'health', 17, 0, false),
  task('t4', 'Reply to emails', 'work', 9, 0, true),
  task('t5', 'Team standup', 'work', 9, 30, true),
  task('t6', 'Read book', 'personal', 8, 0, true),
  task('t7', 'Plan tomorrow', 'personal', 21, 0, true),
  task('t8', 'Morning walk', 'health', 6, 30, true),
  task('t9', 'Pay electricity bill', 'personal', 11, 0, true),
  task('t10', 'Revise React Native', 'study', 12, 0, true),
];
