import { StatusBar } from 'expo-status-bar';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ActionButton } from './src/components/ActionButton';
import { Chip } from './src/components/Chip';
import { ClauseCard } from './src/components/ClauseCard';
import { ConsentRow } from './src/components/ConsentRow';
import { MetricPill } from './src/components/MetricPill';
import { RiskMeter } from './src/components/RiskMeter';
import { SectionCard } from './src/components/SectionCard';
import { UploadPanel } from './src/components/UploadPanel';
import { documentTypes } from './src/data/documentTypes';
import { analyzeDocument } from './src/services/analyzeDocument';
import { exportSummaryPdf } from './src/services/exportSummaryPdf';
import { config } from './src/config';
import { colors, spacing } from './src/theme';
import type { AnalysisResult, DocumentType, UploadedFile } from './src/types';

type Screen = 'home' | 'upload' | 'analyzing' | 'results';

const disclaimer =
  'This app provides general educational explanations of legal documents in plain language. It does not provide legal advice, does not create an attorney-client relationship, and should not be used as a substitute for a licensed attorney.';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedType, setSelectedType] = useState<DocumentType>('lease');
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [hasAcceptedDisclaimer, setHasAcceptedDisclaimer] = useState(false);

  const activeDocumentType = useMemo(
    () => documentTypes.find((item) => item.id === selectedType) ?? documentTypes[0]!,
    [selectedType],
  );

  const chooseDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      copyToCacheDirectory: true,
      multiple: false,
      type: [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain',
      ],
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      if (typeof asset.size === 'number' && asset.size > config.maxUploadBytes) {
        Alert.alert('File too large', 'Please choose a file smaller than 20 MB.');
        return;
      }
      setUploadedFile({
        kind: 'document',
        name: asset.name,
        uri: asset.uri,
        mimeType: asset.mimeType,
        size: asset.size,
      });
    }
  };

  const choosePhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission needed', 'Please allow photo access to choose a document image.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      if (typeof asset.fileSize === 'number' && asset.fileSize > config.maxUploadBytes) {
        Alert.alert('File too large', 'Please choose an image smaller than 20 MB.');
        return;
      }
      setUploadedFile({
        kind: 'image',
        name: asset.fileName ?? 'document-photo.jpg',
        uri: asset.uri,
        mimeType: asset.mimeType,
        size: asset.fileSize,
      });
    }
  };

  const scanWithCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission needed', 'Please allow camera access to scan a document.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      if (typeof asset.fileSize === 'number' && asset.fileSize > config.maxUploadBytes) {
        Alert.alert('File too large', 'Please choose an image smaller than 20 MB.');
        return;
      }
      setUploadedFile({
        kind: 'image',
        name: asset.fileName ?? 'scanned-document.jpg',
        uri: asset.uri,
        mimeType: asset.mimeType,
        size: asset.fileSize,
      });
    }
  };

  const runAnalysis = async () => {
    if (!uploadedFile) {
      Alert.alert('Upload a document', 'Choose a PDF, Word file, or photo before continuing.');
      return;
    }

    if (!hasAcceptedDisclaimer) {
      Alert.alert(
        'Please confirm',
        'Acknowledge that ClauseClear provides educational explanations only before continuing.',
      );
      return;
    }

    setScreen('analyzing');
    try {
      const result = await analyzeDocument(uploadedFile, selectedType);
      setAnalysis(result);
      setScreen('results');
    } catch (error) {
      setScreen('upload');
      Alert.alert(
        'Could not analyze document',
        error instanceof Error ? error.message : 'Please try again.',
      );
    }
  };

  const handleExport = async () => {
    if (!analysis) return;

    try {
      setIsExporting(true);
      await exportSummaryPdf(analysis);
    } catch (error) {
      Alert.alert(
        'Could not export PDF',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setIsExporting(false);
    }
  };

  const restart = () => {
    setUploadedFile(null);
    setAnalysis(null);
    setHasAcceptedDisclaimer(false);
    setScreen('upload');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {screen === 'home' && (
        <ScrollView contentContainerStyle={styles.screen}>
          <Text style={styles.brand}>ClauseClear</Text>
          <View style={styles.heroCard}>
            <Text style={styles.eyebrow}>Plain-English legal document explainer</Text>
            <Text style={styles.heroTitle}>Understand legal documents before you sign.</Text>
            <Text style={styles.heroBody}>
              Upload a lease, contract, agreement, or notice and get a simple explanation in minutes.
            </Text>
            <ActionButton label="Upload document" onPress={() => setScreen('upload')} />
          </View>

          <View style={styles.taglineCard}>
            <Text style={styles.taglineTitle}>Legal documents are confusing.</Text>
            <Text style={styles.taglineBody}>Understanding them shouldn’t be.</Text>
          </View>

          <SectionCard title="Built first for the documents people actually struggle with">
            <View style={styles.featureWrap}>
              {documentTypes.map((item) => (
                <MetricPill key={item.id} label={`${item.icon} ${item.title}`} />
              ))}
            </View>
          </SectionCard>

          <SectionCard title="Trust message">
            <Text style={styles.bodyText}>{disclaimer}</Text>
          </SectionCard>
        </ScrollView>
      )}

      {screen === 'upload' && (
        <ScrollView contentContainerStyle={styles.screen}>
          <Text style={styles.brand}>ClauseClear</Text>
          <Text style={styles.pageTitle}>Upload your document</Text>
          <Text style={styles.pageSubtitle}>
            Start with one document. We’ll turn the dense parts into something you can actually use.
          </Text>

          <SectionCard title="Choose document type">
            <View style={styles.chipWrap}>
              {documentTypes.map((item) => (
                <Chip
                  key={item.id}
                  label={`${item.icon} ${item.title}`}
                  active={item.id === selectedType}
                  onPress={() => setSelectedType(item.id)}
                />
              ))}
            </View>
            <Text style={styles.helperText}>{activeDocumentType.description}</Text>
          </SectionCard>

          <UploadPanel
            file={uploadedFile}
            onChooseDocument={chooseDocument}
            onChoosePhoto={choosePhoto}
            onScanDocument={scanWithCamera}
          />

          <SectionCard title="Educational only">
            <Text style={styles.bodyText}>{disclaimer}</Text>
          </SectionCard>

          <SectionCard title="Privacy">
            <Text style={styles.bodyText}>
              ClauseClear is designed to analyze the upload and return an explanation without keeping
              the original file after processing.
            </Text>
          </SectionCard>

          <ConsentRow
            checked={hasAcceptedDisclaimer}
            onPress={() => setHasAcceptedDisclaimer((value) => !value)}
            label="I understand this is educational information, not legal advice."
          />

          <ActionButton
            label="Analyze document"
            onPress={runAnalysis}
            disabled={!uploadedFile || !hasAcceptedDisclaimer}
          />
        </ScrollView>
      )}

      {screen === 'analyzing' && (
        <View style={[styles.screen, styles.centeredScreen]}>
          <ActivityIndicator size="large" color={colors.ink} />
          <Text style={styles.pageTitle}>Reading the fine print</Text>
          <Text style={[styles.pageSubtitle, styles.centerText]}>
            Pulling out obligations, deadlines, fees, and clauses that may deserve a closer look.
          </Text>
        </View>
      )}

      {screen === 'results' && analysis && (
        <ScrollView contentContainerStyle={styles.screen}>
          <Text style={styles.brand}>ClauseClear</Text>
          <Text style={styles.pageTitle}>{analysis.documentTitle}</Text>
          <Text style={styles.pageSubtitle}>{analysis.documentTypeLabel}</Text>

          <RiskMeter score={analysis.score} level={analysis.riskLevel} />

          <SectionCard title="Plain-English summary">
            <Text style={styles.bodyText}>{analysis.summary}</Text>
          </SectionCard>

          <SectionCard title="What this means for you">
            <Text style={styles.bodyText}>{analysis.whatThisMeansForYou}</Text>
          </SectionCard>

          <SectionCard title="Key obligations">
            {analysis.obligations.map((item) => (
              <Text key={item} style={styles.bulletText}>
                • {item}
              </Text>
            ))}
          </SectionCard>

          <SectionCard title="Important dates and deadlines">
            {analysis.dates.map((item) => (
              <Text key={`${item.label}-${item.value}`} style={styles.bulletText}>
                • {item.label}: {item.value}
              </Text>
            ))}
          </SectionCard>

          <SectionCard title="Fees, penalties, and payment terms">
            {analysis.fees.map((item) => (
              <Text key={item} style={styles.bulletText}>
                • {item}
              </Text>
            ))}
          </SectionCard>

          <SectionCard title="Risky clauses">
            {analysis.riskyClauses.map((clause) => (
              <ClauseCard key={clause.title} clause={clause} />
            ))}
          </SectionCard>

          <SectionCard title="Definitions of legal terms">
            {analysis.terms.map((term) => (
              <View key={term.term} style={styles.termRow}>
                <Text style={styles.termName}>{term.term}</Text>
                <Text style={styles.termDefinition}>{term.definition}</Text>
              </View>
            ))}
          </SectionCard>

          <SectionCard title="Questions to ask a lawyer">
            {analysis.questionsForLawyer.map((item) => (
              <Text key={item} style={styles.bulletText}>
                • {item}
              </Text>
            ))}
          </SectionCard>

          <SectionCard title="Safety note">
            <Text style={styles.bodyText}>{disclaimer}</Text>
          </SectionCard>

          <SectionCard title="Privacy note">
            <Text style={styles.bodyText}>
              This summary was generated from your upload. The app is designed so the backend can
              discard the original document after analysis instead of building a hidden document
              archive.
            </Text>
          </SectionCard>

          <View style={styles.actionsRow}>
            <ActionButton
              label={isExporting ? 'Preparing PDF…' : 'Export summary PDF'}
              onPress={handleExport}
              disabled={isExporting}
            />
            <ActionButton label="Analyze another" variant="secondary" onPress={restart} />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  screen: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  centeredScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerText: {
    textAlign: 'center',
  },
  brand: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  heroCard: {
    backgroundColor: colors.ink,
    borderRadius: 28,
    padding: spacing.xl,
    gap: spacing.md,
  },
  eyebrow: {
    color: colors.softGold,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: colors.white,
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
  },
  heroBody: {
    color: colors.fog,
    fontSize: 16,
    lineHeight: 24,
  },
  taglineCard: {
    backgroundColor: colors.paper,
    borderRadius: 22,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.line,
  },
  taglineTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  taglineBody: {
    color: colors.slate,
    fontSize: 16,
    marginTop: 4,
  },
  pageTitle: {
    color: colors.ink,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
  },
  pageSubtitle: {
    color: colors.slate,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyText: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 22,
  },
  helperText: {
    color: colors.slate,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.sm,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  featureWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  bulletText: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 6,
  },
  termRow: {
    gap: 4,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  termName: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  termDefinition: {
    color: colors.slate,
    fontSize: 14,
    lineHeight: 21,
  },
  actionsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
});
