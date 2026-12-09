import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";
import type {
  RequestOtpPayload,
  VerifyOtpPayload,
} from "@/features/auth/types/auth.types";

export function useRequestOtpMutation() {
  return useMutation({
    mutationFn: (payload: RequestOtpPayload) => authService.requestOtp(payload),
  });
}

export function useVerifyOtpMutation() {
  return useMutation({
    mutationFn: (payload: VerifyOtpPayload) => authService.verifyOtp(payload),
  });
}
