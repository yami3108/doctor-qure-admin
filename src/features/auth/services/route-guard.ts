import { redirect } from "@tanstack/react-router";
import { authService } from "@/features/auth/services/auth.service";

export function requireAuth() {
  if (!authService.isAuthenticated()) {
    throw redirect({ to: "/login", replace: true });
  }
}

export function redirectIfAuthenticated() {
  if (authService.isAuthenticated()) {
    throw redirect({ to: "/dashboard", replace: true });
  }
}
