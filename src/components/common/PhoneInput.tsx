import * as React from "react";
import { FormInput, type FormInputProps } from "./FormInput";

export const PhoneInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ onChange, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 15);
      e.target.value = digitsOnly;
      onChange?.(e);
    };

    return (
      <FormInput
        ref={ref}
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="Enter phone number"
        onChange={handleChange}
        {...props}
      />
    );
  }
);

PhoneInput.displayName = "PhoneInput";
