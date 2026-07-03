import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { usePlaces } from '@/src/context/PlacesContext';
import { colors, radii, spacing } from '@/src/constants/theme';
import {
  ensureGeofencePermissions,
  registerGeofences,
} from '@/src/services/geofencing';
import {
  requestBackgroundPermission,
  requestForegroundPermission,
} from '@/src/services/location';
import { isMapboxConfigured } from '@/src/services/mapbox';
import { requestNotificationPermission } from '@/src/services/notifications';

export default function SettingsScreen() {
  const { places, refreshPlaces, removePlace } = usePlaces();

  async function handleEnablePermissions() {
    const foreground = await requestForegroundPermission();
    const background = await requestBackgroundPermission();
    const notifications = await requestNotificationPermission();

    Alert.alert(
      'Permissions',
      [
        `Location (foreground): ${foreground ? 'granted' : 'denied'}`,
        `Location (background): ${background ? 'granted' : 'denied'}`,
        `Notifications: ${notifications ? 'granted' : 'denied'}`,
      ].join('\n'),
    );

    if (background) {
      await registerGeofences(places);
    }
  }

  async function handleRefreshGeofences() {
    const granted = await ensureGeofencePermissions();
    if (!granted) {
      Alert.alert('Background location required', 'Enable background location to monitor places.');
      return;
    }
    await refreshPlaces();
    Alert.alert('Updated', 'Geofences refreshed for saved places.');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Permissions</Text>
          <Text style={styles.body}>
            DoSpot uses your location only to remind you when you arrive at or leave saved places.
          </Text>
          <Pressable style={styles.button} onPress={handleEnablePermissions}>
            <Text style={styles.buttonText}>Request Permissions</Text>
          </Pressable>
          <Pressable style={styles.secondaryButton} onPress={handleRefreshGeofences}>
            <Text style={styles.secondaryButtonText}>Refresh Geofences</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Map Search</Text>
          <Text style={styles.body}>
            {isMapboxConfigured()
              ? 'Mapbox search is configured.'
              : 'Add EXPO_PUBLIC_MAPBOX_TOKEN to enable live place search. Fallback suggestions are used until then.'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Saved Places ({places.length})</Text>
          {places.map((place) => (
            <View key={place.id} style={styles.placeRow}>
              <View style={styles.placeInfo}>
                <Text style={styles.placeName}>{place.name}</Text>
                <Text style={styles.placeMeta}>{place.radius}m · {place.tasks.length} tasks</Text>
              </View>
              <Pressable
                onPress={() =>
                  Alert.alert('Delete place?', place.name, [
                    { text: 'Cancel', style: 'cancel' },
                    {
                      text: 'Delete',
                      style: 'destructive',
                      onPress: () => removePlace(place.id),
                    },
                  ])
                }
              >
                <Text style={styles.deleteText}>Delete</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  body: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryButton: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.primary,
    fontWeight: '600',
  },
  placeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  placeInfo: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  placeName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  placeMeta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  deleteText: {
    color: colors.danger,
    fontWeight: '600',
  },
});
