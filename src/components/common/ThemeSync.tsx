import { useThemeSync } from '@/hooks/useThemeSync';

/**
 * Applies the saved color scheme to Uniwind.
 * It has to be a component inside <AppDataProvider> because the hook reads app data.
 */
export default function ThemeSync() {
  useThemeSync();
  return null;
}
