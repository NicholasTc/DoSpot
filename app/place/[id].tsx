import { Stack, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { TaskListItem } from '@/components/TaskListItem';
import { usePlaces } from '@/src/context/PlacesContext';
import { colors, radii, spacing } from '@/src/constants/theme';

export default function PlaceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { places, loading, toggleTask } = usePlaces();
  const place = places.find((item) => item.id === id);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!place) {
    return (
      <View style={styles.loader}>
        <Text style={styles.empty}>Place not found.</Text>
      </View>
    );
  }

  const openCount = place.tasks.filter((task) => !task.completed).length;

  return (
    <>
      <Stack.Screen options={{ title: place.name }} />
      <View style={styles.container}>
        <Text style={styles.meta}>
          {openCount} open task{openCount === 1 ? '' : 's'} · {place.radius}m radius
        </Text>
        <View style={styles.card}>
          {place.tasks.map((task) => (
            <TaskListItem
              key={task.id}
              task={task}
              onToggle={() => toggleTask(place.id, task.id)}
            />
          ))}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
    gap: spacing.sm,
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.md,
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  empty: {
    color: colors.textSecondary,
    fontSize: 16,
  },
});
