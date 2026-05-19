import { sampleAnalyses } from '../data/sampleAnalyses';
import { config } from '../config';
import { requestAnalysis } from './apiClient';
import type { AnalysisResult, DocumentType, UploadedFile } from '../types';

export async function analyzeDocument(
  file: UploadedFile,
  documentType: DocumentType,
): Promise<AnalysisResult> {
  if (config.useMockAnalysis) {
    await wait(1100);
    return {
      ...sampleAnalyses[documentType],
      sourceFileName: file.name,
      analyzedAt: new Date().toISOString(),
    };
  }

  return requestAnalysis(file, documentType);
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
