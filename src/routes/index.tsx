import { createFileRoute, redirect } from "@tanstack/react-router";
import { authService } from "@/features/auth/services/auth.service";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({
      to: authService.isAuthenticated() ? "/dashboard" : "/login",
      replace: true,
    });
  },
});
