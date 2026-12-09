export const AUTH_STORAGE_KEYS = {
  TOKEN: "dq_admin_token",
  USER: "dq_admin_user",
} as const;

/**
 * Development-only mock OTP for local testing when VITE_USE_MOCK_AUTH is enabled.
 * Never use in production.
 */
export const DEV_MOCK_OTP = "123456";
export const OTP_LENGTH = 6;
export const OTP_RESEND_SECONDS = 60;

