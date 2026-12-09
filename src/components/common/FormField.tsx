import * as React from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label
        htmlFor={id}
        className="text-[13px] font-medium text-[var(--brand-heading)]"
      >
        {label}
      </Label>
      {children}
      {error ? (
        <p
          role="alert"
          className="text-xs font-medium text-[var(--destructive)]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
