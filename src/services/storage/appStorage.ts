import AsyncStorage from '@react-native-async-storage/async-storage';

import { createAppStorage } from './createAppStorage';
import { MIGRATIONS } from './migrations';

// The real storage, wired to AsyncStorage. All logic lives in createAppStorage.
export const { loadAppData, saveAppData } = createAppStorage(AsyncStorage, {
  migrations: MIGRATIONS,
});
