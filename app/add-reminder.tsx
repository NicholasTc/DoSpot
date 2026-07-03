import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { PlaceSearchInput } from '@/components/PlaceSearchInput';
import { usePlaces } from '@/src/context/PlacesContext';
import { colors, radii, spacing } from '@/src/constants/theme';
import { ensureGeofencePermissions } from '@/src/services/geofencing';
import { PlaceSearchResult, TriggerType } from '@/src/types';

const RADIUS_OPTIONS = [100, 150, 200, 250, 300];
const TRIGGER_OPTIONS: { label: string; value: TriggerType }[] = [
  { label: 'Arriving', value: 'enter' },
  { label: 'Leaving', value: 'exit' },
  { label: 'Both', value: 'both' },
];

export default function AddReminderScreen() {
  const router = useRouter();
  const { upsertPlaceWithTask } = usePlaces();
  const [taskTitle, setTaskTitle] = useState('');
  const [placeQuery, setPlaceQuery] = useState('');
  const [selectedPlace, setSelectedPlace] = useState<PlaceSearchResult | null>(null);
  const [radius, setRadius] = useState(200);
  const [triggerType, setTriggerType] = useState<TriggerType>('both');
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!taskTitle.trim()) {
      Alert.alert('Missing task', 'Enter a task name.');
      return;
    }
    if (!selectedPlace) {
      Alert.alert('Missing place', 'Search and select a place.');
      return;
    }

    setSaving(true);
    try {
      await ensureGeofencePermissions();
      await upsertPlaceWithTask({
        taskTitle,
        placeName: selectedPlace.name,
        latitude: selectedPlace.latitude,
        longitude: selectedPlace.longitude,
        radius,
        triggerType,
      });
      Alert.alert('Saved', 'Your place-based reminder is ready.');
      setTaskTitle('');
      setPlaceQuery('');
      setSelectedPlace(null);
    } catch (error) {
      Alert.alert('Could not save', error instanceof Error ? error.message : 'Try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Add Reminder',
          headerLeft: () => (
            <Pressable onPress={() => router.back()} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.field}>
          <Text style={styles.label}>Task</Text>
          <TextInput
            style={styles.input}
            placeholder="Buy pen"
            value={taskTitle}
            onChangeText={setTaskTitle}
          />
        </View>

        <View style={styles.field}>
          <PlaceSearchInput
            value={placeQuery}
            onChangeText={(value) => {
              setPlaceQuery(value);
              setSelectedPlace(null);
            }}
            onSelect={(result) => {
              setSelectedPlace(result);
              setPlaceQuery(result.name);
            }}
            selected={selectedPlace}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Radius: {radius}m</Text>
          <View style={styles.optionRow}>
            {RADIUS_OPTIONS.map((option) => (
              <Pressable
                key={option}
                style={[styles.chip, radius === option && styles.chipActive]}
                onPress={() => setRadius(option)}
              >
                <Text style={[styles.chipText, radius === option && styles.chipTextActive]}>
                  {option}m
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Trigger</Text>
          <View style={styles.optionRow}>
            {TRIGGER_OPTIONS.map((option) => (
              <Pressable
                key={option.value}
                style={[styles.chip, triggerType === option.value && styles.chipActive]}
                onPress={() => setTriggerType(option.value)}
              >
                <Text
                  style={[
                    styles.chipText,
                    triggerType === option.value && styles.chipTextActive,
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable
          style={[styles.saveButton, saving && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.saveButtonText}>{saving ? 'Saving...' : 'Save Reminder'}</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    gap: spacing.lg,
    backgroundColor: colors.background,
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.text,
    fontWeight: '500',
  },
  chipTextActive: {
    color: '#fff',
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  closeButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  closeText: {
    fontSize: 18,
    color: colors.textSecondary,
    fontWeight: '400',
  },
});
