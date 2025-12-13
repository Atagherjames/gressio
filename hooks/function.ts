import { SecureValue } from "@/.expo/types/screen";
import * as SecureStore from "expo-secure-store";
export function formatStat(num: number) {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(num % 1000 === 0 ? 0 : 1)}K`;
  }
  return num.toString();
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
