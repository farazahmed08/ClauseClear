import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../theme';

interface MetricPillProps {
  label: string;
}

export function MetricPill({ label }: MetricPillProps) {
  return (
    <View style={styles.pill}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: 999,
    backgroundColor: colors.canvas,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  label: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '600',
  },
});

