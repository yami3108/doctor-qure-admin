import * as React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PrimaryButtonProps
  extends React.ComponentProps<typeof Button> {
  isLoading?: boolean;
  loadingText?: string;
}

export function PrimaryButton({
  children,
  className,
  disabled,
  isLoading = false,
  loadingText,
  ...props
}: PrimaryButtonProps) {
  return (
    <Button
      disabled={disabled || isLoading}
      className={cn(
        "h-11 w-full rounded-lg bg-[var(--brand-primary)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          <span>{loadingText ?? children}</span>
        </span>
      ) : (
        children
      )}
    </Button>
  );
}
