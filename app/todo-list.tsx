import { FlatList, StyleSheet, Text, View } from 'react-native';

import { TaskListItem } from '@/components/TaskListItem';
import { usePlaces } from '@/src/context/PlacesContext';
import { colors, radii, spacing } from '@/src/constants/theme';

export default function TodoListScreen() {
  const { places, toggleTask } = usePlaces();

  return (
    <FlatList
        contentContainerStyle={styles.container}
        data={places}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No saved places yet. Add your first reminder.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.placeName}>{item.name}</Text>
            <Text style={styles.meta}>
              {item.tasks.filter((task) => !task.completed).length} open · {item.radius}m radius
            </Text>
            {item.tasks.map((task) => (
              <TaskListItem
                key={task.id}
                task={task}
                onToggle={() => toggleTask(item.id, task.id)}
              />
            ))}
          </View>
        )}
      />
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
    marginBottom: spacing.md,
  },
  placeName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  meta: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  empty: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: spacing.xl,
    fontSize: 16,
  },
});
