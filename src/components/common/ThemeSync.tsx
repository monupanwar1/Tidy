import { useThemeSync } from '@/hooks/useThemeSync';

/** Thin wrapper that keeps the old import path working. */
export default function ThemeSync() {
  useThemeSync();
  return null;
}
