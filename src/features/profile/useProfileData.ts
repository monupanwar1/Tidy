import { useState } from 'react';

import { MOCK_PROFILE, MOCK_PROFILE_SETTINGS } from '../../data/mockProfile';
import type { Profile } from '../../types';
import { getInitial, normalizeName } from './profileUtils';
import { ProfileSettings } from './types';


/**
 * The only data seam for the Profile screen.
 * When storage lands, replace the two TODO(storage) sources and nothing else.
 */
export function useProfileData() {
  // TODO(storage): replace with the persisted profile
  const [profile, setProfile] = useState<Profile>(MOCK_PROFILE);
  // TODO(storage): replace with persisted settings
  const [settings, setSettings] = useState<ProfileSettings>(
    MOCK_PROFILE_SETTINGS,
  );

  /** Returns false (and changes nothing) when the name is empty after cleaning. */
  const updateName = (raw: string): boolean => {
    const name = normalizeName(raw);
    if (!name) return false;
    setProfile((p) => ({ ...p, name }));
    return true;
  };

  // Mock only: these flip saved state. They do not change the app theme or schedule notifications yet.
  const setDarkMode = (darkMode: boolean) =>
    setSettings((s) => ({ ...s, darkMode }));
  const setNotificationsEnabled = (notificationsEnabled: boolean) =>
    setSettings((s) => ({ ...s, notificationsEnabled }));

  return {
    name: profile.name,
    initial: getInitial(profile.name),
    settings,
    updateName,
    setDarkMode,
    setNotificationsEnabled,
  };
}
