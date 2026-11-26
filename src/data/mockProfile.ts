
import { ProfileSettings } from '@/features/profile/types';
import type { Profile } from '../types';

// TEMPORARY mock data for the Profile screen.
// Delete this file when the storage feature lands.

export const MOCK_PROFILE: Profile = { name: 'Monu Panwar' };

export const MOCK_PROFILE_SETTINGS: ProfileSettings = {
  darkMode: false,
  notificationsEnabled: true,
};
