import { DEV_MOCK_OTP } from "@/constants/auth";
import type {
  AuthSession,
  RequestOtpPayload,
  RequestOtpResponse,
  VerifyOtpPayload,
} from "@/features/auth/types/auth.types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Development-only mock OTP request handler.
 * Simulates network latency without calling a real backend.
 */
export async function mockRequestOtp(
  payload: RequestOtpPayload
): Promise<RequestOtpResponse> {
  await delay(350);
  if (!payload.phoneNumber.trim()) {
    throw new Error("Phone number is required.");
  }
  return {
    success: true,
    message: `Development OTP sent (use ${DEV_MOCK_OTP}).`,
  };
}

/**
 * Development-only mock OTP verification handler.
 * Validates against DEV_MOCK_OTP and returns a mock admin session.
 */
export async function mockVerifyOtp(
  payload: VerifyOtpPayload
): Promise<AuthSession> {
  await delay(500);
  if (payload.otp.trim() !== DEV_MOCK_OTP) {
    throw new Error(
      `Invalid OTP. Use development mock OTP ${DEV_MOCK_OTP} to sign in.`
    );
  }

  return {
    token: `dev-mock-token-${Date.now()}`,
    user: {
      id: "admin-1",
      fullName: "Full Name",
      initials: "SA",
      phoneNumber: payload.phoneNumber.trim(),
      role: "Super Admin",
    },
  };
}
