import { CategoryColor } from '../../types';

// Tailwind only sees FULL class names, so they are written out literally here
// instead of being built like `bg-${color}-bg`.
type CategoryStyle = {
  tint: string; // background tint
  text: string; // accent text
  cssVar: string; // accent color for icons (see Icon.tsx)
};

const STYLES: Record<CategoryColor, CategoryStyle> = {
  work: { tint: 'bg-work-bg', text: 'text-work', cssVar: '--color-work' },
  study: { tint: 'bg-study-bg', text: 'text-study', cssVar: '--color-study' },
  health: {
    tint: 'bg-health-bg',
    text: 'text-health',
    cssVar: '--color-health',
  },
  personal: {
    tint: 'bg-personal-bg',
    text: 'text-personal',
    cssVar: '--color-personal',
  },
};

export function getCategoryStyle(color: CategoryColor): CategoryStyle {
  return STYLES[color] ?? STYLES.work;
}
