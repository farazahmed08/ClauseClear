import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, spacing } from '../theme';

interface ChipProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

export function Chip({ label, active, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.chip, active ? styles.activeChip : styles.inactiveChip]}
    >
      <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  activeChip: {
    backgroundColor: colors.ink,
  },
  inactiveChip: {
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
  },
  label: {
    color: colors.slate,
    fontSize: 14,
    fontWeight: '600',
  },
  activeLabel: {
    color: colors.white,
  },
});

