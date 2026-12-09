// Уведомления: на Android/iOS — локальные push-уведомления через expo-notifications,
// в веб-версии — системное уведомление браузера (если разрешено) и баннер внутри приложения.
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { KEYS, getItem, setItem } from '../storage/storage';

export const DEFAULT_NOTIFICATION_SETTINGS = {
  enabled: true,
  sales: true,
  newArrivals: true,
  orderStatus: false,
  dailyReminder: false,
  reminderHour: 18,
  sound: true,
};

const listeners = new Set();
// Подписка на показ уведомления внутри приложения (баннер).
export function subscribeInApp(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function emitInApp(notification) {
  listeners.forEach((l) => l(notification));
}

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function loadNotificationSettings() {
  return { ...DEFAULT_NOTIFICATION_SETTINGS, ...(await getItem(KEYS.NOTIFICATIONS, {})) };
}

export async function saveNotificationSettings(settings) {
  await setItem(KEYS.NOTIFICATIONS, settings);
  if (Platform.OS !== 'web') await scheduleDailyReminder(settings);
  return settings;
}

export async function requestPermission() {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (window.Notification.permission === 'default') {
        try { await window.Notification.requestPermission(); } catch (e) { /* ignore */ }
      }
    }
    return true; // баннер внутри приложения работает всегда
  }
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'StudyShop',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

async function scheduleDailyReminder(settings) {
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!settings.enabled || !settings.dailyReminder) return;
  await Notifications.scheduleNotificationAsync({
    content: { title: 'StudyShop', body: 'Загляните в каталог — появились новые товары для учёбы!' },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: settings.reminderHour,
      minute: 0,
    },
  });
}

export async function sendTestNotification() {
  const settings = await loadNotificationSettings();
  if (!settings.enabled) {
    throw new Error('Уведомления выключены. Включите их в настройках уведомлений.');
  }
  const granted = await requestPermission();
  if (!granted) throw new Error('Нет разрешения на показ уведомлений');

  const notification = {
    title: '🎉 Тестовое уведомление',
    body: 'Уведомления StudyShop работают! Скидка 20% на тетради до конца недели.',
    date: new Date(),
  };

  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && 'Notification' in window && window.Notification.permission === 'granted') {
      new window.Notification(notification.title, { body: notification.body });
    }
  } else {
    await Notifications.scheduleNotificationAsync({
      content: { title: notification.title, body: notification.body, sound: settings.sound },
      trigger: null, // показать сразу
    });
  }
  emitInApp(notification);
  return notification;
}
