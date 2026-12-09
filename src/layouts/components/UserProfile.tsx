import { LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { AdminUser } from "@/features/auth/types/auth.types";

interface UserProfileProps {
  user: AdminUser | null;
  onLogout: () => void;
}

export function UserProfile({ user, onLogout }: UserProfileProps) {
  const fullName = user?.fullName || "Full Name";
  const phoneNumber = user?.phoneNumber || "Phone Number";
  const initials = user?.initials || "SA";

  return (
    <div className="mt-auto border-t border-white/15 pt-4">
      <div className="flex items-center gap-3 px-1">
        <Avatar className="size-9 shrink-0 bg-white">
          <AvatarFallback className="bg-white text-xs font-semibold text-[var(--brand-primary)]">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium leading-tight text-white">
            {fullName}
          </p>
          <p className="mt-0.5 truncate text-xs leading-tight text-white/80">
            {phoneNumber}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onLogout}
        className="mt-4 flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
      >
        <LogOut className="size-4 shrink-0" aria-hidden="true" />
        <span>Log Out</span>
      </button>
    </div>
  );
}
