// Локальное хранилище приложения (AsyncStorage).
// На Android/iOS данные сохраняются в нативном хранилище устройства,
// в веб-версии — в window.localStorage.
import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = '@studyshop/';

export const KEYS = {
  USERS: `${PREFIX}users`,
  SESSION: `${PREFIX}session`,
  SETTINGS: `${PREFIX}settings`,
  NOTIFICATIONS: `${PREFIX}notificationSettings`,
  API_CACHE: `${PREFIX}apiProductsCache`,
  favorites: (email) => `${PREFIX}favorites:${email}`,
};

export async function getItem(key, fallback = null) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch (e) {
    console.warn('storage.getItem error', key, e);
    return fallback;
  }
}

export async function setItem(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function removeItem(key) {
  await AsyncStorage.removeItem(key);
}

// Возвращает все записи приложения — используется на экране «Данные в хранилище».
export async function getAllAppData() {
  const keys = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(PREFIX)).sort();
  const pairs = await AsyncStorage.multiGet(keys);
  return pairs.map(([key, value]) => ({ key, value }));
}

export async function clearCache() {
  await AsyncStorage.removeItem(KEYS.API_CACHE);
}
