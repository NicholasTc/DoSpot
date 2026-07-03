import * as Location from 'expo-location';

export type UserCoordinates = {
  latitude: number;
  longitude: number;
};

export async function requestForegroundPermission(): Promise<boolean> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === Location.PermissionStatus.GRANTED;
}

export async function requestBackgroundPermission(): Promise<boolean> {
  const { status } = await Location.requestBackgroundPermissionsAsync();
  return status === Location.PermissionStatus.GRANTED;
}

export async function getCurrentCoordinates(): Promise<UserCoordinates | null> {
  const granted = await requestForegroundPermission();
  if (!granted) {
    return null;
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
}

export function getDistanceMeters(
  from: UserCoordinates,
  to: UserCoordinates,
): number {
  const earthRadius = 6371000;
  const latDelta = toRadians(to.latitude - from.latitude);
  const lonDelta = toRadians(to.longitude - from.longitude);
  const a =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(lonDelta / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadius * c;
}

export function isWithinRadius(
  user: UserCoordinates,
  target: UserCoordinates,
  radiusMeters: number,
): boolean {
  return getDistanceMeters(user, target) <= radiusMeters;
}

function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}
