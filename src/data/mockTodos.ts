import type { Category, Task } from '../types';

// TEMPORARY mock data for the Todos screen.
// Delete this file when the storage feature lands.

const NOW = new Date().toISOString();

/** ISO date-time relative to today, e.g. isoAt(1, 9, 30) = tomorrow 09:30. */
function isoAt(dayOffset: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

function makeTask(
  id: string,
  title: string,
  categoryId: string,
  dueAt?: string,
  done = false,
): Task {
  return {
    id,
    title,
    categoryId,
    dueAt,
    completedAt: done ? (dueAt ?? NOW) : undefined,
    createdAt: dueAt ?? NOW,
    updatedAt: NOW,
  };
}

export const MOCK_TODO_CATEGORIES: Category[] = [
  {
    id: 'cat-work',
    name: 'Work',
    color: 'work',
    icon: 'briefcase',
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'cat-study',
    name: 'Study',
    color: 'study',
    icon: 'book-open',
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'cat-health',
    name: 'Health',
    color: 'health',
    icon: 'heart',
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'cat-personal',
    name: 'Personal',
    color: 'personal',
    icon: 'user',
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const MOCK_TODO_TASKS: Task[] = [
  // Yesterday
  makeTask(
    't-01',
    'Submit weekly timesheet',
    'cat-work',
    isoAt(-1, 17, 0),
    true,
  ),

  // Today
  makeTask('t-02', 'Morning run', 'cat-health', isoAt(0, 7, 30), true),
  makeTask(
    't-03',
    'Plan the week’s priorities',
    'cat-work',
    isoAt(0, 9, 15),
    true,
  ),
  makeTask('t-04', 'Review pull request', 'cat-work', isoAt(0, 11, 0)),
  makeTask(
    't-05',
    'Read the React Native docs on navigation',
    'cat-study',
    isoAt(0, 13, 30),
  ),
  makeTask(
    't-06',
    'Prepare the quarterly project report and share it with the whole team',
    'cat-work',
    isoAt(0, 15, 0),
  ),
  makeTask('t-07', 'Buy groceries', 'cat-personal', isoAt(0, 17, 30)),
  makeTask('t-08', 'Evening stretch', 'cat-health', isoAt(0, 19, 0)),
  makeTask('t-09', 'Call the dentist', 'cat-personal'), // no due time

  // Tomorrow
  makeTask('t-10', 'Team sync', 'cat-work', isoAt(1, 10, 0)),
  makeTask('t-11', 'Pay the electricity bill', 'cat-personal', isoAt(1, 18, 0)),
];
