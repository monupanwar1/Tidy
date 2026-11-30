import { useAppData } from '../../context/AppDataContext';
import { ensureNotificationPermissions } from '../../services/notifications/localNotifications';
import { getInitial, normalizeName } from './profileUtils';

/** The data seam for the Profile screen. Name and settings now come from saved storage. */
export function useProfileData() {
  const { data, setProfileName, updateSettings } = useAppData();
  const { name } = data.profile;
  const { colorScheme, notificationsEnabled } = data.settings;

  /** Returns false (and changes nothing) when the name is empty after cleaning. */
  const updateName = (raw: string): boolean => {
    const clean = normalizeName(raw);
    if (!clean) return false;
    setProfileName(clean);
    return true;
  };

  return {
    name,
    initial: getInitial(name),
    // The switch is on only for "dark". "system" shows as off until the plan decides.
    settings: { darkMode: colorScheme === 'dark', notificationsEnabled },
    updateName,
    setDarkMode: (dark: boolean) =>
      updateSettings({ colorScheme: dark ? 'dark' : 'light' }),
    setNotificationsEnabled: async (enabled: boolean) => {
      if (enabled) {
        await ensureNotificationPermissions();
      }
      updateSettings({ notificationsEnabled: enabled });
    },
  };
}
