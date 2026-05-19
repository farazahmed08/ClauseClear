import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../theme';
import type { UploadedFile } from '../types';
import { ActionButton } from './ActionButton';
import { SectionCard } from './SectionCard';

interface UploadPanelProps {
  file: UploadedFile | null;
  onChooseDocument: () => void;
  onChoosePhoto: () => void;
  onScanDocument: () => void;
}

export function UploadPanel({
  file,
  onChooseDocument,
  onChoosePhoto,
  onScanDocument,
}: UploadPanelProps) {
  return (
    <SectionCard title="Upload file">
      <View style={styles.actions}>
        <ActionButton label="Choose PDF / Word file" onPress={onChooseDocument} />
        <ActionButton label="Choose document photo" variant="secondary" onPress={onChoosePhoto} />
        <ActionButton label="Scan with camera" variant="secondary" onPress={onScanDocument} />
      </View>

      {file ? (
        <View style={styles.fileCard}>
          <Text style={styles.fileName}>{file.name}</Text>
          <Text style={styles.fileMeta}>
            {file.kind === 'image' ? 'Photo upload' : 'Document upload'}
            {typeof file.size === 'number' ? ` · ${formatBytes(file.size)}` : ''}
          </Text>
        </View>
      ) : (
        <Text style={styles.helperText}>PDF, DOCX, TXT, or a clear document photo.</Text>
      )}
    </SectionCard>
  );
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const styles = StyleSheet.create({
  actions: {
    gap: spacing.sm,
  },
  fileCard: {
    backgroundColor: colors.canvas,
    borderRadius: 18,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  fileName: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  fileMeta: {
    color: colors.slate,
    fontSize: 13,
    marginTop: 4,
  },
  helperText: {
    color: colors.slate,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.sm,
  },
});
