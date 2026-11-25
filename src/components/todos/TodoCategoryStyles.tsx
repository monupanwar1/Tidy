import type { CategoryColor } from '../../types';

// Full class names so Tailwind can detect them.
// Same idea as components/categories/categoryStyles.ts: swap to that file if you prefer one source.
export const TODO_CATEGORY_STYLES: Record<
  CategoryColor,
  { box: string; text: string }
> = {
  work: { box: 'bg-work-bg', text: 'text-work' },
  study: { box: 'bg-study-bg', text: 'text-study' },
  health: { box: 'bg-health-bg', text: 'text-health' },
  personal: { box: 'bg-personal-bg', text: 'text-personal' },
};
