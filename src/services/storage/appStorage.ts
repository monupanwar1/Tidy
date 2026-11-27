import AsyncStorage from '@react-native-async-storage/async-storage';

import { createAppStorage } from './createAppStorage';

// The real storage, wired to AsyncStorage. All logic lives in createAppStorage.
export const { loadAppData, saveAppData } = createAppStorage(AsyncStorage);
