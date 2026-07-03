import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { registerGeofences } from '../services/geofencing';
import { requestNotificationPermission } from '../services/notifications';
import {
  createId,
  deletePlace,
  getPlaces,
  savePlace,
  seedMockDataIfNeeded,
  updateTask,
} from '../storage';
import { Place, Task, TriggerType } from '../types';

type PlacesContextValue = {
  places: Place[];
  loading: boolean;
  refreshPlaces: () => Promise<void>;
  upsertPlaceWithTask: (input: {
    taskTitle: string;
    placeName: string;
    latitude: number;
    longitude: number;
    radius: number;
    triggerType: TriggerType;
    existingPlaceId?: string;
  }) => Promise<Place>;
  toggleTask: (placeId: string, taskId: string) => Promise<void>;
  removePlace: (placeId: string) => Promise<void>;
};

const PlacesContext = createContext<PlacesContextValue | undefined>(undefined);

function triggerFlags(triggerType: TriggerType): Pick<Task, 'triggerOnEnter' | 'triggerOnExit'> {
  if (triggerType === 'enter') {
    return { triggerOnEnter: true, triggerOnExit: false };
  }
  if (triggerType === 'exit') {
    return { triggerOnEnter: false, triggerOnExit: true };
  }
  return { triggerOnEnter: true, triggerOnExit: true };
}

export function PlacesProvider({ children }: { children: React.ReactNode }) {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshPlaces = useCallback(async () => {
    const nextPlaces = await getPlaces();
    setPlaces(nextPlaces);
    await registerGeofences(nextPlaces).catch((e) =>
      console.warn('registerGeofences failed:', e),
    );
  }, []);

  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      await requestNotificationPermission().catch(() => {});
      const seeded = await seedMockDataIfNeeded();
      if (mounted) {
        setPlaces(seeded);
        setLoading(false);
        await registerGeofences(seeded).catch((e) =>
          console.warn('registerGeofences failed on bootstrap:', e),
        );
      }
    }

    bootstrap();
    return () => {
      mounted = false;
    };
  }, []);

  const upsertPlaceWithTask = useCallback(
    async (input: {
      taskTitle: string;
      placeName: string;
      latitude: number;
      longitude: number;
      radius: number;
      triggerType: TriggerType;
      existingPlaceId?: string;
    }) => {
      const flags = triggerFlags(input.triggerType);
      const task: Task = {
        id: createId('task'),
        title: input.taskTitle.trim(),
        completed: false,
        ...flags,
        createdAt: new Date().toISOString(),
      };

      const existing = input.existingPlaceId
        ? places.find((place) => place.id === input.existingPlaceId)
        : places.find(
            (place) =>
              place.name.toLowerCase() === input.placeName.trim().toLowerCase() &&
              Math.abs(place.latitude - input.latitude) < 0.0001 &&
              Math.abs(place.longitude - input.longitude) < 0.0001,
          );

      let savedPlace: Place;
      if (existing) {
        savedPlace = {
          ...existing,
          radius: input.radius,
          tasks: [...existing.tasks, task],
        };
      } else {
        savedPlace = {
          id: createId('place'),
          name: input.placeName.trim(),
          latitude: input.latitude,
          longitude: input.longitude,
          radius: input.radius,
          tasks: [task],
        };
      }

      await savePlace(savedPlace);
      await refreshPlaces();
      return savedPlace;
    },
    [places, refreshPlaces],
  );

  const toggleTask = useCallback(
    async (placeId: string, taskId: string) => {
      const place = places.find((item) => item.id === placeId);
      const task = place?.tasks.find((item) => item.id === taskId);
      if (!task) {
        return;
      }
      await updateTask(placeId, taskId, { completed: !task.completed });
      await refreshPlaces();
    },
    [places, refreshPlaces],
  );

  const removePlace = useCallback(
    async (placeId: string) => {
      await deletePlace(placeId);
      await refreshPlaces();
    },
    [refreshPlaces],
  );

  const value = useMemo(
    () => ({
      places,
      loading,
      refreshPlaces,
      upsertPlaceWithTask,
      toggleTask,
      removePlace,
    }),
    [places, loading, refreshPlaces, upsertPlaceWithTask, toggleTask, removePlace],
  );

  return <PlacesContext.Provider value={value}>{children}</PlacesContext.Provider>;
}

export function usePlaces() {
  const context = useContext(PlacesContext);
  if (!context) {
    throw new Error('usePlaces must be used within PlacesProvider');
  }
  return context;
}
