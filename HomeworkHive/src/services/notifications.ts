import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

let handlerConfigured = false;

function ensureHandler() {
  if (handlerConfigured || Platform.OS === 'web') return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
  handlerConfigured = true;
}

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    ensureHandler();
    const existing = await Notifications.getPermissionsAsync();
    if (existing.granted) return true;
    const requested = await Notifications.requestPermissionsAsync();
    return requested.granted;
  } catch {
    return false;
  }
}

export async function scheduleGentleReminder(
  title: string,
  body: string,
  secondsFromNow: number = 5
): Promise<string | null> {
  if (Platform.OS === 'web') return null;
  try {
    const granted = await requestNotificationPermissions();
    if (!granted) return null;
    return await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: Math.max(1, secondsFromNow),
      },
    });
  } catch {
    return null;
  }
}

export async function notifyTaskDueTomorrow(taskTitle: string) {
  return scheduleGentleReminder(
    'Friendly reminder',
    `"${taskTitle}" is due tomorrow. You’ve got this!`,
    60 * 60
  );
}

export async function notifyRewardApproved(rewardTitle: string) {
  return scheduleGentleReminder(
    'Reward approved!',
    `Your request for "${rewardTitle}" was approved.`,
    2
  );
}

export async function notifyNewTeacherMessage(senderName: string) {
  return scheduleGentleReminder(
    `Message from ${senderName}`,
    'Open HomeworkHive to read the latest note.',
    2
  );
}
