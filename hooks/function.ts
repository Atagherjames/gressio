import { SecureValue } from "@/types/screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
export function formatStat(num?: number | string): string {
  const value = typeof num === 'string' ? Number(num) || 0 : num || 0;
  if (value >= 1000) {
    return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}K`;
  }
  return value.toString();
}

const SECURE_STORE_DEFAULT_OPTIONS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED,
};

/**
 * Save a value (will be JSON.stringified) under a key.
 */
export async function saveSecureItem(
  key: string,
  value: SecureValue
): Promise<void> {
  const serialized = value === null ? "" : JSON.stringify(value);
  await SecureStore.setItemAsync(key, serialized, SECURE_STORE_DEFAULT_OPTIONS);
}

/**
 * Retrieve and JSON.parse a stored value.
 */
export async function getSecureItem<T = unknown>(key: string): Promise<T | null> {
  const stored = await SecureStore.getItemAsync(key, SECURE_STORE_DEFAULT_OPTIONS);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as T;
  } catch {
    return stored as unknown as T;
  }
}

/**
 * Remove a stored value.
 */
export async function deleteSecureItem(key: string): Promise<void> {
  await SecureStore.deleteItemAsync(key, SECURE_STORE_DEFAULT_OPTIONS);
}

/**
 * Save a value (will be JSON.stringified) to AsyncStorage for general non-sensitive caching.
 */
export async function saveLocalItem(key: string, value: unknown): Promise<void> {
  try {
    const serialized = value === null ? "" : JSON.stringify(value);
    await AsyncStorage.setItem(key, serialized);
  } catch (error) {
    console.warn(`[AsyncStorage] Failed to save key "${key}":`, error);
  }
}

/**
 * Retrieve and JSON.parse a stored value from AsyncStorage.
 */
export async function getLocalItem<T = unknown>(key: string): Promise<T | null> {
  try {
    const stored = await AsyncStorage.getItem(key);
    if (!stored) return null;
    try {
      return JSON.parse(stored) as T;
    } catch {
      return stored as unknown as T;
    }
  } catch (error) {
    return null;
  }
}

/**
 * Remove a stored value from AsyncStorage.
 */
export async function deleteLocalItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
  }
}

