import { z } from "zod";
import { OTP_LENGTH } from "@/constants/auth";

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Phone number is required")
  .regex(/^\d{10,15}$/, "Enter a valid phone number (10-15 digits)");

export const otpSchema = z
  .string()
  .trim()
  .min(1, "OTP is required")
  .regex(
    new RegExp(`^\\d{${OTP_LENGTH}}$`),
    `OTP must be ${OTP_LENGTH} digits`
  );

export const loginSchema = z.object({
  phoneNumber: phoneSchema,
  otp: otpSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
