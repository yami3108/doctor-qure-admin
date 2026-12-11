import type { EntityStatus } from "@/types/management";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: EntityStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const isActive = status === "ACTIVE";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
        isActive
          ? "bg-[#E6F4EA] text-[#1E7E34]"
          : "bg-[#E8F1FD] text-[#2563EB]",
        className
      )}
    >
      {status}
    </span>
  );
}
