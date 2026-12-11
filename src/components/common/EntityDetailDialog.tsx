import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface DetailField {
  label: string;
  value: ReactNode;
}

interface EntityDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  fields: DetailField[];
}

export function EntityDetailDialog({
  open,
  onOpenChange,
  title,
  subtitle,
  fields,
}: EntityDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-[var(--brand-heading)]">
            {title}
          </DialogTitle>
          {subtitle ? (
            <DialogDescription className="text-xs text-[var(--brand-muted)]">
              {subtitle}
            </DialogDescription>
          ) : null}
        </DialogHeader>

        <dl className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {fields.map((field) => (
            <div
              key={field.label}
              className="rounded-lg border border-[var(--brand-border)]/70 bg-[var(--brand-section)]/40 px-3 py-2.5"
            >
              <dt className="text-[11px] font-medium text-[var(--brand-muted)]">
                {field.label}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[var(--brand-heading)]">
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  );
}
