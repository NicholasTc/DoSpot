import * as Notifications from 'expo-notifications';

import { Place } from '../types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission(): Promise<boolean> {
  const settings = await Notifications.getPermissionsAsync();
  if (settings.granted) {
    return true;
  }

  const updated = await Notifications.requestPermissionsAsync();
  return updated.granted;
}

export async function scheduleEnterNotification(place: Place): Promise<void> {
  const pendingTasks = place.tasks.filter((task) => !task.completed && task.triggerOnEnter);
  if (pendingTasks.length === 0) {
    return;
  }

  const taskList = pendingTasks.map((task) => task.title).join(', ');

  await Notifications.scheduleNotificationAsync({
    content: {
      title: `You're near ${place.name}`,
      body: `Don't forget: ${taskList}`,
      data: { placeId: place.id, type: 'enter' },
    },
    trigger: null,
  });
}

export async function scheduleExitNotification(place: Place): Promise<void> {
  const pendingTasks = place.tasks.filter((task) => !task.completed && task.triggerOnExit);
  if (pendingTasks.length === 0) {
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: `Leaving ${place.name}?`,
      body: `You still have ${pendingTasks.length} unfinished task${pendingTasks.length === 1 ? '' : 's'}.`,
      data: { placeId: place.id, type: 'exit' },
    },
    trigger: null,
  });
}

export function addNotificationResponseListener(
  handler: (placeId: string) => void,
): Notifications.EventSubscription {
  return Notifications.addNotificationResponseReceivedListener((response) => {
    const placeId = response.notification.request.content.data?.placeId;
    if (typeof placeId === 'string') {
      handler(placeId);
    }
  });
}
