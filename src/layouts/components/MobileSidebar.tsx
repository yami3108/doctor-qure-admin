import { useEffect } from "react";
import type { AdminUser } from "@/features/auth/types/auth.types";
import { Sidebar } from "./Sidebar";

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
  user: AdminUser | null;
  onLogout: () => void;
}

export function MobileSidebar({
  isOpen,
  onClose,
  currentPath,
  user,
  onLogout,
}: MobileSidebarProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="relative z-10 h-full w-64 max-w-[80vw] shrink-0 shadow-xl">
        <Sidebar
          currentPath={currentPath}
          user={user}
          onLogout={() => {
            onClose();
            onLogout();
          }}
          onNavigate={onClose}
          showCloseButton
          onClose={onClose}
        />
      </div>
    </div>
  );
}
