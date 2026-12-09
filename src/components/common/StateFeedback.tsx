import { AlertCircle, Inbox, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function LoadingState({
  label = "Loading...",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[160px] flex-col items-center justify-center gap-2 text-sm text-[var(--brand-muted)]",
        className
      )}
    >
      <Loader2 className="size-5 animate-spin text-[var(--brand-primary)]" />
      <span>{label}</span>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[180px] flex-col items-center justify-center rounded-xl border border-dashed border-[var(--brand-border)] bg-[var(--brand-section)]/50 p-6 text-center",
        className
      )}
    >
      <Inbox className="mb-2 size-6 text-[var(--brand-muted)]" />
      <p className="text-sm font-medium text-[var(--brand-heading)]">{title}</p>
      {description ? (
        <p className="mt-1 max-w-sm text-xs text-[var(--brand-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function ErrorMessage({
  message,
  className,
}: {
  message?: string | null;
  className?: string;
}) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700",
        className
      )}
    >
      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
