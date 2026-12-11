export type CategoryColor = 'work' | 'study' | 'health' | 'personal';

export type Task = {
  id: string;
  title: string;
  notes?: string;
  categoryId?: string;
  dueAt?: string; // ISO date-time
  reminderAt?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  id: string;
  name: string;
  color: CategoryColor;
  icon: string; // key from categoryIcons
  createdAt: string;
  updatedAt: string;
};

export type Profile = { name: string };

/** A category plus how many of today's tasks belong to it (Home categories). */
export type CategorySummary = { category: Category; count: number };
