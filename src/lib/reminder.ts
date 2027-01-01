import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const KEY = 'reminderHour';
const CHANNEL = 'daily';

/** Phones only: browsers do not schedule local notifications. */
export const remindersSupported = Platform.OS !== 'web';

if (remindersSupported) {
  // Also show the reminder if it arrives with the app open.
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

export async function getReminder(): Promise<number | null> {
  const saved = await AsyncStorage.getItem(KEY);
  return saved === null ? null : Number(saved);
}

/** Schedules one notification a day at `hour`, or none. Returns false if permission was denied. */
export async function setReminder(hour: number | null): Promise<boolean> {
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (hour === null) {
    await AsyncStorage.removeItem(KEY);
    return true;
  }
  // Android 13 only asks for permission once a channel exists.
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Recordatorio diario',
      // The linter cannot follow this re-export; the type check does.
      // eslint-disable-next-line import/namespace
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) {
    await AsyncStorage.removeItem(KEY);
    return false;
  }
  await Notifications.scheduleNotificationAsync({
    content: { title: 'Tu reto de Lulo', body: 'Tres preguntas, tres minutos.' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute: 0, channelId: CHANNEL },
  });
  await AsyncStorage.setItem(KEY, String(hour));
  return true;
}
