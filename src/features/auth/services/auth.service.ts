import { env } from "@/config/env";
import { AUTH_STORAGE_KEYS } from "@/constants/auth";
import { apiClient } from "@/lib/axios";
import { mockRequestOtp, mockVerifyOtp } from "@/services/mock/auth.mock";
import type {
  AdminUser,
  AuthSession,
  RequestOtpPayload,
  RequestOtpResponse,
  VerifyOtpPayload,
} from "@/features/auth/types/auth.types";

export const authService = {
  async requestOtp(payload: RequestOtpPayload): Promise<RequestOtpResponse> {
    if (env.useMockAuth) {
      return mockRequestOtp(payload);
    }
    const { data } = await apiClient.post<RequestOtpResponse>(
      "/auth/request-otp",
      payload
    );
    return data;
  },

  async verifyOtp(payload: VerifyOtpPayload): Promise<AuthSession> {
    const session = env.useMockAuth
      ? await mockVerifyOtp(payload)
      : (await apiClient.post<AuthSession>("/auth/verify-otp", payload)).data;

    authService.saveSession(session);
    return session;
  },

  saveSession(session: AuthSession): void {
    localStorage.setItem(AUTH_STORAGE_KEYS.TOKEN, session.token);
    localStorage.setItem(AUTH_STORAGE_KEYS.USER, JSON.stringify(session.user));
  },

  clearSession(): void {
    localStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
    localStorage.removeItem(AUTH_STORAGE_KEYS.USER);
  },

  getToken(): string | null {
    return localStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
  },

  getCurrentUser(): AdminUser | null {
    const raw = localStorage.getItem(AUTH_STORAGE_KEYS.USER);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AdminUser;
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return Boolean(authService.getToken() && authService.getCurrentUser());
  },
};
