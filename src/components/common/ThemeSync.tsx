import { useEffect } from 'react';
import { Uniwind } from 'uniwind';

import { useAppData } from '../../context/AppDataContext';

/** Applies the saved color scheme ('light', 'dark' or 'system') to Uniwind. Renders nothing. */
export function ThemeSync() {
  const { status, data } = useAppData();
  const scheme = data.settings.colorScheme;

  useEffect(() => {
    if (status === 'ready') Uniwind.setTheme(scheme);
  }, [status, scheme]);

  return null;
}
