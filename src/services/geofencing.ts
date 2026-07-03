import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';

import { getPlaceById } from '../storage';
import { Place } from '../types';

import { scheduleEnterNotification, scheduleExitNotification } from './notifications';

export const GEOFENCE_TASK = 'DOSPOT_GEOFENCE_TASK';

TaskManager.defineTask(GEOFENCE_TASK, async ({ data, error }) => {
  if (error) {
    console.error('Geofence task error:', error.message);
    return;
  }

  const event = data as {
    eventType: Location.GeofencingEventType;
    region: Location.LocationRegion;
  };

  const place = await getPlaceById(String(event.region.identifier));
  if (!place) {
    return;
  }

  if (event.eventType === Location.GeofencingEventType.Enter) {
    await scheduleEnterNotification(place);
  }

  if (event.eventType === Location.GeofencingEventType.Exit) {
    await scheduleExitNotification(place);
  }
});

export async function registerGeofences(places: Place[]): Promise<void> {
  try {
    const background = await Location.getBackgroundPermissionsAsync();
    if (background.status !== Location.PermissionStatus.GRANTED) {
      return;
    }

    const hasStarted = await Location.hasStartedGeofencingAsync(GEOFENCE_TASK);
    if (hasStarted) {
      await Location.stopGeofencingAsync(GEOFENCE_TASK);
    }

    if (places.length === 0) {
      return;
    }

    const regions: Location.LocationRegion[] = places.map((place) => ({
      identifier: place.id,
      latitude: place.latitude,
      longitude: place.longitude,
      radius: place.radius,
      notifyOnEnter: place.tasks.some((task) => task.triggerOnEnter && !task.completed),
      notifyOnExit: place.tasks.some((task) => task.triggerOnExit && !task.completed),
    }));

    await Location.startGeofencingAsync(GEOFENCE_TASK, regions);
  } catch (error) {
    console.warn('Geofencing not available:', (error as Error).message);
  }
}

export async function ensureGeofencePermissions(): Promise<boolean> {
  const foreground = await Location.requestForegroundPermissionsAsync();
  if (foreground.status !== Location.PermissionStatus.GRANTED) {
    return false;
  }

  const background = await Location.requestBackgroundPermissionsAsync();
  return background.status === Location.PermissionStatus.GRANTED;
}
