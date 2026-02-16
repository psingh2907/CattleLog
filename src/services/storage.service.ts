/**
 * Storage service - AsyncStorage abstraction with error handling
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const getItem = async <T>(key: string): Promise<T | null> => {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return null;
    const parsed = JSON.parse(raw) as T;
    return parsed;
  } catch (e) {
    if (e instanceof Error) {
      console.warn('[Storage] getItem failed:', key, e.message);
    }
    return null;
  }
};

const setItem = async <T>(key: string, value: T): Promise<void> => {
  try {
    const json = JSON.stringify(value);
    await AsyncStorage.setItem(key, json);
  } catch (e) {
    if (e instanceof Error) {
      console.error('[Storage] setItem failed:', key, e.message);
    }
    throw e;
  }
};

const removeItem = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    if (e instanceof Error) {
      console.error('[Storage] removeItem failed:', key, e.message);
    }
    throw e;
  }
};

export { getItem, setItem, removeItem };
