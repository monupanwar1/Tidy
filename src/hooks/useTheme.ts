import { useProfileData } from '../features/profile/useProfileData';

/**
 * Hook to expose the dark mode setting from the profile.
 * It returns the current darkMode boolean and a setter that updates the profile settings.
 */
export function useTheme() {
  const { settings, setDarkMode } = useProfileData();
  return {
    darkMode: settings?.darkMode ?? false,
    setDarkMode,
  };
}
