import AsyncStorage from '@react-native-async-storage/async-storage';

import { MOCK_PLACES } from './mockData';
import { Place, Task } from './types';

const PLACES_KEY = '@dospot/places';
const SEEDED_KEY = '@dospot/seeded';

export async function getPlaces(): Promise<Place[]> {
  const raw = await AsyncStorage.getItem(PLACES_KEY);
  if (!raw) {
    return [];
  }
  return JSON.parse(raw) as Place[];
}

export async function savePlaces(places: Place[]): Promise<void> {
  await AsyncStorage.setItem(PLACES_KEY, JSON.stringify(places));
}

export async function savePlace(place: Place): Promise<void> {
  const places = await getPlaces();
  const index = places.findIndex((item) => item.id === place.id);
  if (index >= 0) {
    places[index] = place;
  } else {
    places.push(place);
  }
  await savePlaces(places);
}

export async function deletePlace(placeId: string): Promise<void> {
  const places = await getPlaces();
  await savePlaces(places.filter((place) => place.id !== placeId));
}

export async function getPlaceById(placeId: string): Promise<Place | undefined> {
  const places = await getPlaces();
  return places.find((place) => place.id === placeId);
}

export async function updateTask(
  placeId: string,
  taskId: string,
  updates: Partial<Task>,
): Promise<Place | undefined> {
  const places = await getPlaces();
  const placeIndex = places.findIndex((place) => place.id === placeId);
  if (placeIndex < 0) {
    return undefined;
  }

  const place = places[placeIndex];
  place.tasks = place.tasks.map((task) =>
    task.id === taskId ? { ...task, ...updates } : task,
  );
  places[placeIndex] = place;
  await savePlaces(places);
  return place;
}

export async function addTaskToPlace(placeId: string, task: Task): Promise<Place | undefined> {
  const places = await getPlaces();
  const placeIndex = places.findIndex((place) => place.id === placeId);
  if (placeIndex < 0) {
    return undefined;
  }

  places[placeIndex].tasks.push(task);
  await savePlaces(places);
  return places[placeIndex];
}

export async function seedMockDataIfNeeded(): Promise<Place[]> {
  const seeded = await AsyncStorage.getItem(SEEDED_KEY);
  const existing = await getPlaces();
  if (seeded && existing.length > 0) {
    return existing;
  }

  await savePlaces(MOCK_PLACES);
  await AsyncStorage.setItem(SEEDED_KEY, 'true');
  return MOCK_PLACES;
}

export function createId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
