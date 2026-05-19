import { config } from '../config';
import type { AnalysisResult, DocumentType, HealthResponse, UploadedFile } from '../types';

const DEFAULT_TIMEOUT_MS = 60_000;

export async function getHealth(): Promise<HealthResponse> {
  const response = await fetchWithTimeout(`${config.apiBaseUrl}/v1/health`, undefined, 10_000);

  if (!response.ok) {
    throw new Error('Backend is unavailable.');
  }

  return (await response.json()) as HealthResponse;
}

export async function requestAnalysis(
  file: UploadedFile,
  documentType: DocumentType,
): Promise<AnalysisResult> {
  if (!config.apiBaseUrl) {
    throw new Error('Missing API URL. Set EXPO_PUBLIC_API_BASE_URL before using live analysis.');
  }

  const body = new FormData();
  body.append('documentType', documentType);
  body.append(
    'file',
    {
      uri: file.uri,
      name: file.name,
      type: file.mimeType ?? 'application/octet-stream',
    } as unknown as Blob,
  );

  const response = await fetchWithTimeout(
    `${config.apiBaseUrl}/v1/analyze`,
    {
      method: 'POST',
      body,
    },
    DEFAULT_TIMEOUT_MS,
  );

  if (!response.ok) {
    const payload = await safeJson(response);
    const detail =
      typeof payload?.detail === 'string' ? payload.detail : 'Analysis failed. Please try again.';
    throw new Error(detail);
  }

  return (await response.json()) as AnalysisResult;
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init?: RequestInit,
  timeoutMs = DEFAULT_TIMEOUT_MS,
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(input, {
      ...init,
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function safeJson(response: Response): Promise<Record<string, unknown> | null> {
  try {
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

