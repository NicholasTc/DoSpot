import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '@/src/constants/theme';
import { Place } from '@/src/types';

type ReminderCardProps = {
  place: Place;
  variant: 'enter' | 'exit';
  onPress: () => void;
};

export function ReminderCard({ place, variant, onPress }: ReminderCardProps) {
  const pendingTasks = place.tasks.filter((task) => !task.completed);
  const taskPreview = pendingTasks
    .slice(0, 3)
    .map((task) => task.title)
    .join(', ');

  const title =
    variant === 'enter'
      ? `You're near ${place.name}`
      : `Leaving ${place.name}?`;

  const subtitle =
    variant === 'enter'
      ? `Don't forget: ${taskPreview}`
      : `You still have ${pendingTasks.length} unfinished task${pendingTasks.length === 1 ? '' : 's'}.`;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>View Reminder</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.mapOverlay,
    borderRadius: radii.lg,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
