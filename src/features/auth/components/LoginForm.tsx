import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { FormField } from "@/components/common/FormField";
import { OTPInput } from "@/components/common/OTPInput";
import { PhoneInput } from "@/components/common/PhoneInput";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { ErrorMessage } from "@/components/common/StateFeedback";
import { env } from "@/config/env";
import { DEV_MOCK_OTP } from "@/constants/auth";
import {
  useRequestOtpMutation,
  useVerifyOtpMutation,
} from "@/features/auth/hooks/useAuth";
import { useOtpCountdown } from "@/features/auth/hooks/useOtpCountdown";
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/login.schema";

export function LoginForm() {
  const navigate = useNavigate();
  const [otpRequested, setOtpRequested] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const { secondsLeft, isActive: isCountdownActive, startCountdown } =
    useOtpCountdown();

  const requestOtpMutation = useRequestOtpMutation();
  const verifyOtpMutation = useVerifyOtpMutation();

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      phoneNumber: "",
      otp: "",
    },
  });

  const handleRequestOtp = async () => {
    if (isCountdownActive || requestOtpMutation.isPending) return;

    setFormError(null);
    setStatusMessage(null);

    const isPhoneValid = await trigger("phoneNumber");
    if (!isPhoneValid) return;

    const phoneNumber = getValues("phoneNumber");

    try {
      await requestOtpMutation.mutateAsync({ phoneNumber });
      setOtpRequested(true);
      startCountdown();
      setStatusMessage(
        env.useMockAuth
          ? `OTP sent. Development mock OTP: ${DEV_MOCK_OTP}`
          : "OTP sent to your phone number."
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to send OTP. Please try again.";
      setFormError(message);
    }
  };

  const onSubmit = async (values: LoginFormValues) => {
    setFormError(null);

    if (!otpRequested) {
      setFormError("Please request an OTP before logging in.");
      return;
    }

    try {
      await verifyOtpMutation.mutateAsync({
        phoneNumber: values.phoneNumber,
        otp: values.otp,
      });
      await navigate({ to: "/dashboard", replace: true });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Invalid OTP. Please try again.";
      setFormError(message);
    }
  };

  const isSubmitDisabled =
    !otpRequested || !isValid || verifyOtpMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex w-full flex-col"
    >
      <div className="mb-7">
        <h1 className="text-[32px] font-bold leading-none tracking-tight text-[var(--brand-primary)] sm:text-[36px]">
          Welcome Back
        </h1>
        <p className="mt-2 text-sm text-[var(--brand-muted)]">
          Log in into your account
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <FormField
          id="phoneNumber"
          label="Phone Number"
          error={errors.phoneNumber?.message}
        >
          <PhoneInput
            id="phoneNumber"
            aria-invalid={Boolean(errors.phoneNumber)}
            {...register("phoneNumber")}
          />
        </FormField>

        <div className="flex flex-col gap-1.5">
          <FormField id="otp" label="OTP" error={errors.otp?.message}>
            <OTPInput
              id="otp"
              aria-invalid={Boolean(errors.otp)}
              {...register("otp")}
            />
          </FormField>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            {statusMessage ? (
              <p className="text-xs font-medium text-[var(--brand-primary)]">
                {statusMessage}
              </p>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={handleRequestOtp}
              disabled={isCountdownActive || requestOtpMutation.isPending}
              className="shrink-0 text-xs font-medium text-[var(--brand-primary)] transition-opacity hover:underline disabled:cursor-not-allowed disabled:opacity-60 disabled:no-underline"
            >
              {requestOtpMutation.isPending
                ? "Sending..."
                : isCountdownActive
                  ? `Resend OTP in ${secondsLeft}s`
                  : otpRequested
                    ? "Resend OTP"
                    : "Get OTP"}
            </button>
          </div>
        </div>

        <ErrorMessage message={formError} />

        <div className="pt-2">
          <PrimaryButton
            type="submit"
            disabled={isSubmitDisabled}
            isLoading={verifyOtpMutation.isPending}
            loadingText="Logging in..."
          >
            Log in
          </PrimaryButton>
        </div>
      </div>
    </form>
  );
}
