import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TablePaginationProps {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function getPageNumbers(current: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  if (current > 3) {
    pages.push("ellipsis");
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (current < totalPages - 2) {
    pages.push("ellipsis");
  }

  pages.push(totalPages);
  return pages;
}

export function TablePagination({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
}: TablePaginationProps) {
  const startEntry = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endEntry = Math.min(page * pageSize, total);
  const pages = getPageNumbers(page, Math.max(1, totalPages));

  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
      <p className="text-xs text-[var(--brand-muted)]">
        Showing {startEntry} to {endEntry} of {total} entries
      </p>

      <nav
        aria-label="Table pagination"
        className="flex items-center gap-1"
      >
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="inline-flex size-7 items-center justify-center rounded-md text-[var(--brand-muted)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-heading)] disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronLeft className="size-4" />
        </button>

        {pages.map((item, idx) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${idx}`}
              className="inline-flex size-7 items-center justify-center text-xs text-[var(--brand-muted)]"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn(
                "inline-flex size-7 items-center justify-center rounded-md text-xs font-medium transition-colors",
                item === page
                  ? "bg-[#E6F4F3] font-semibold text-[var(--brand-primary)]"
                  : "text-[var(--brand-muted)] hover:bg-[var(--brand-section)] hover:text-[var(--brand-heading)]"
              )}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          className="inline-flex size-7 items-center justify-center rounded-md text-[var(--brand-muted)] transition-colors hover:bg-[var(--brand-section)] hover:text-[var(--brand-heading)] disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronRight className="size-4" />
        </button>
      </nav>
    </div>
  );
}
