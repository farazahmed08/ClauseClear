const rawApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim() ?? '';

export const config = {
  apiBaseUrl: rawApiBaseUrl.replace(/\/$/, ''),
  useMockAnalysis: process.env.EXPO_PUBLIC_USE_MOCK_ANALYSIS === 'true',
  maxUploadBytes: 20 * 1024 * 1024,
};

