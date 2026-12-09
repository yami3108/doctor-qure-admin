import * as React from "react";
import { OTP_LENGTH } from "@/constants/auth";
import { FormInput, type FormInputProps } from "./FormInput";

export const OTPInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ onChange, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH);
      e.target.value = digitsOnly;
      onChange?.(e);
    };

    return (
      <FormInput
        ref={ref}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={OTP_LENGTH}
        placeholder="Enter OTP"
        onChange={handleChange}
        {...props}
      />
    );
  }
);

OTPInput.displayName = "OTPInput";
