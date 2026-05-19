export type DocumentType = 'lease' | 'employment' | 'car' | 'loan';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface UploadedFile {
  kind: 'document' | 'image';
  name: string;
  uri: string;
  mimeType?: string;
  size?: number;
}

export interface DateItem {
  label: string;
  value: string;
}

export interface RiskyClause {
  title: string;
  originalClause: string;
  plainEnglish: string;
  whyItMatters: string;
  askBeforeSigning: string;
}

export interface LegalTerm {
  term: string;
  definition: string;
}

export interface AnalysisResult {
  documentTitle: string;
  documentTypeLabel: string;
  sourceFileName: string;
  analyzedAt: string;
  score: number;
  riskLevel: RiskLevel;
  summary: string;
  whatThisMeansForYou: string;
  obligations: string[];
  dates: DateItem[];
  fees: string[];
  riskyClauses: RiskyClause[];
  questionsForLawyer: string[];
  terms: LegalTerm[];
}

export interface HealthResponse {
  status: 'ok';
  service: string;
}

