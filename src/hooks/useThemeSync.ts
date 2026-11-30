import { useEffect } from 'react';
import { Uniwind } from 'uniwind';
import { useAppData } from '@/context/AppDataContext';

/**
 * Sync Uniwind's theme with the persisted colorScheme from the app context.
 * Runs when the app data is ready and whenever the user changes the setting.
 */
export function useThemeSync() {
  const { data, status } = useAppData();
  const { colorScheme } = data.settings;

  useEffect(() => {
    if (status !== 'ready') return;
    // Uniwind expects 'light' | 'dark' | 'system'
    Uniwind.setTheme(colorScheme);
  }, [status, colorScheme]);
}
