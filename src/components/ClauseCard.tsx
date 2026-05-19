import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../theme';
import type { RiskyClause } from '../types';

interface ClauseCardProps {
  clause: RiskyClause;
}

export function ClauseCard({ clause }: ClauseCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{clause.title}</Text>
      <Field label="Original clause" value={clause.originalClause} />
      <Field label="Plain English" value={clause.plainEnglish} />
      <Field label="Why it matters" value={clause.whyItMatters} />
      <Field label="Ask before signing" value={`“${clause.askBeforeSigning}”`} />
    </View>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    backgroundColor: colors.canvas,
    padding: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  field: {
    gap: 4,
  },
  label: {
    color: colors.slate,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  value: {
    color: colors.ink,
    fontSize: 14,
    lineHeight: 21,
  },
});

