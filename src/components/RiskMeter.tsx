import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../theme';
import type { RiskLevel } from '../types';

interface RiskMeterProps {
  score: number;
  level: RiskLevel;
}

export function RiskMeter({ score, level }: RiskMeterProps) {
  const tone =
    level === 'Low' ? colors.green : level === 'High' ? colors.red : colors.amber;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.label}>Document score</Text>
          <Text style={styles.score}>{score}/100</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: tone }]}>
          <Text style={styles.badgeText}>{level} risk</Text>
        </View>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${score}%`, backgroundColor: tone }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.paper,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 22,
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    color: colors.slate,
    fontSize: 13,
    fontWeight: '600',
  },
  score: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: '700',
    marginTop: 2,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  badgeText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 13,
  },
  track: {
    height: 10,
    backgroundColor: colors.canvas,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});

