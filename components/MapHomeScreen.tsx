import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import MapView, { Circle, Marker, Region } from 'react-native-maps';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FloatingAddButton } from '@/components/FloatingAddButton';
import { HeaderButton } from '@/components/HeaderButton';
import { ReminderCard } from '@/components/ReminderCard';
import { usePlaces } from '@/src/context/PlacesContext';
import { colors, spacing } from '@/src/constants/theme';
import {
  getCurrentCoordinates,
  isWithinRadius,
  UserCoordinates,
} from '@/src/services/location';
import { Place } from '@/src/types';

const DEFAULT_REGION: Region = {
  latitude: 32.8801,
  longitude: -117.234,
  latitudeDelta: 0.03,
  longitudeDelta: 0.03,
};

export function MapHomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);
  const { places, loading } = usePlaces();
  const [userLocation, setUserLocation] = useState<UserCoordinates | null>(null);
  const [nearbyPlace, setNearbyPlace] = useState<Place | null>(null);
  const [wasNearbyPlaceId, setWasNearbyPlaceId] = useState<string | null>(null);
  const [cardVariant, setCardVariant] = useState<'enter' | 'exit'>('enter');

  useEffect(() => {
    let mounted = true;

    async function loadLocation() {
      const coords = await getCurrentCoordinates();
      if (!mounted) {
        return;
      }

      if (coords) {
        setUserLocation(coords);
        mapRef.current?.animateToRegion(
          {
            ...coords,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          },
          600,
        );
      }
    }

    loadLocation();
    const interval = setInterval(loadLocation, 15000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!userLocation) {
      return;
    }

    const activePlace = places.find((place) => {
      const hasPendingTasks = place.tasks.some((task) => !task.completed);
      return (
        hasPendingTasks &&
        isWithinRadius(userLocation, place, place.radius)
      );
    });

    if (activePlace) {
      setNearbyPlace(activePlace);
      setCardVariant('enter');
      setWasNearbyPlaceId(activePlace.id);
      return;
    }

    if (wasNearbyPlaceId) {
      const previousPlace = places.find((place) => place.id === wasNearbyPlaceId);
      const hasUnfinishedExitTasks = previousPlace?.tasks.some(
        (task) => !task.completed && task.triggerOnExit,
      );
      if (previousPlace && hasUnfinishedExitTasks) {
        setNearbyPlace(previousPlace);
        setCardVariant('exit');
      } else {
        setNearbyPlace(null);
      }
      setWasNearbyPlaceId(null);
      return;
    }

    setNearbyPlace(null);
  }, [userLocation, places, wasNearbyPlaceId]);

  const initialRegion = useMemo(() => {
    if (userLocation) {
      return {
        ...userLocation,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      };
    }
    if (places[0]) {
      return {
        latitude: places[0].latitude,
        longitude: places[0].longitude,
        latitudeDelta: 0.03,
        longitudeDelta: 0.03,
      };
    }
    return DEFAULT_REGION;
  }, [places, userLocation]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation
        showsMyLocationButton={Platform.OS === 'android'}
      >
        {places.map((place) => (
          <Marker
            key={place.id}
            coordinate={{ latitude: place.latitude, longitude: place.longitude }}
            title={place.name}
            description={`${place.tasks.filter((task) => !task.completed).length} tasks`}
            pinColor={colors.primary}
          />
        ))}
        {places.map((place) => (
          <Circle
            key={`${place.id}_circle`}
            center={{ latitude: place.latitude, longitude: place.longitude }}
            radius={place.radius}
            strokeColor={`${colors.primary}55`}
            fillColor={`${colors.primary}22`}
          />
        ))}
      </MapView>

      <View style={[styles.topBar, { top: insets.top + spacing.sm }]}>
        <HeaderButton label="To-Do" onPress={() => router.push('/todo-list')} />
        <HeaderButton label="Options" onPress={() => router.push('/settings')} />
      </View>

      {nearbyPlace ? (
        <View style={[styles.bottomCard, { bottom: insets.bottom + 88 }]}>
          <ReminderCard
            place={nearbyPlace}
            variant={cardVariant}
            onPress={() => router.push(`/place/${nearbyPlace.id}`)}
          />
        </View>
      ) : null}

      <View style={[styles.addButton, { bottom: insets.bottom + spacing.lg }]}>
        <FloatingAddButton onPress={() => router.push('/add-reminder')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFill,
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  topBar: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottomCard: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
  },
  addButton: {
    position: 'absolute',
    right: spacing.lg,
  },
});
