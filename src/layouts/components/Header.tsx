import { Menu, Stethoscope } from "lucide-react";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--brand-border)] bg-white px-4 md:hidden">
      <div className="flex items-center gap-2 text-[var(--brand-primary)]">
        <Stethoscope className="size-5 shrink-0" aria-hidden="true" />
        <span className="text-base font-semibold tracking-tight text-[var(--brand-heading)]">
          Doctor Qure
        </span>
      </div>

      <button
        type="button"
        onClick={onOpenMobileMenu}
        aria-label="Open navigation menu"
        className="inline-flex size-10 items-center justify-center rounded-lg border border-[var(--brand-border)] text-[var(--brand-heading)] transition-colors hover:bg-[var(--brand-section)]"
      >
        <Menu className="size-5" />
      </button>
    </header>
  );
}
