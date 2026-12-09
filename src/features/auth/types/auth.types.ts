export interface AdminUser {
  id: string;
  fullName: string;
  initials: string;
  phoneNumber: string;
  role: string;
}

export interface AuthSession {
  token: string;
  user: AdminUser;
}

export interface RequestOtpPayload {
  phoneNumber: string;
}

export interface RequestOtpResponse {
  success: boolean;
  message: string;
}

export interface VerifyOtpPayload {
  phoneNumber: string;
  otp: string;
}
