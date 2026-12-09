export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "/api",
  useMockAuth: import.meta.env.VITE_USE_MOCK_AUTH !== "false",
} as const;
