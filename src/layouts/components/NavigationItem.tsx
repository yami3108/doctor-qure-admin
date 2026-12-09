import { Link } from "@tanstack/react-router";
import type { NavItemConfig } from "@/constants/navigation";
import { cn } from "@/lib/utils";

interface NavigationItemProps {
  item: NavItemConfig;
  isActive: boolean;
  onClick?: () => void;
}

export function NavigationItem({
  item,
  isActive,
  onClick,
}: NavigationItemProps) {
  const Icon = item.icon;

  return (
    <Link
      to={item.to}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[13px] font-medium transition-colors",
        isActive
          ? "bg-white text-[var(--brand-primary)] shadow-xs"
          : "text-white/95 hover:bg-white/10 hover:text-white"
      )}
    >
      <Icon
        className={cn(
          "size-4 shrink-0",
          isActive ? "text-[var(--brand-primary)]" : "text-white"
        )}
        aria-hidden="true"
      />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}
