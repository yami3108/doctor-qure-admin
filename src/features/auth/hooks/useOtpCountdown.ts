import { useCallback, useEffect, useState } from "react";
import { OTP_RESEND_SECONDS } from "@/constants/auth";

export function useOtpCountdown(initialSeconds = OTP_RESEND_SECONDS) {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [secondsLeft]);

  const startCountdown = useCallback(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  const resetCountdown = useCallback(() => {
    setSecondsLeft(0);
  }, []);

  return {
    secondsLeft,
    isActive: secondsLeft > 0,
    startCountdown,
    resetCountdown,
  };
}
