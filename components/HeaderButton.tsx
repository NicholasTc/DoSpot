import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radii, spacing } from '@/src/constants/theme';

type HeaderButtonProps = {
  label: string;
  onPress: () => void;
};

export function HeaderButton({ label, onPress }: HeaderButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.mapOverlay,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  label: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 15,
  },
});
