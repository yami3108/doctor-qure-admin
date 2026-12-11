import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { StatusFilter } from "@/types/management";

interface TableToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (value: StatusFilter) => void;
  searchPlaceholder?: string;
}

const STATUS_LABELS: Record<StatusFilter, string> = {
  ALL: "All Status",
  ACTIVE: "Active",
  INACTIVE: "Inactive",
};

export function TableToolbar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  searchPlaceholder = "Search...",
}: TableToolbarProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-[270px]">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--brand-muted)]/80"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="h-9 rounded-lg border-[var(--brand-border)] bg-white pl-9 pr-3 text-sm text-[var(--brand-heading)] placeholder:text-[var(--brand-muted)]/70 focus-visible:border-[var(--brand-primary)] focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/15"
        />
      </div>

      <div className="flex items-center justify-between gap-2.5 sm:justify-end">
        <span className="text-xs font-medium text-[var(--brand-muted)]">
          Filter by
        </span>
        <Select
          value={statusFilter}
          onValueChange={(value) => {
            if (value) {
              onStatusFilterChange(value as StatusFilter);
            }
          }}
        >
          <SelectTrigger
            aria-label="Filter by status"
            className="h-9 min-w-[130px] rounded-lg border-[var(--brand-border)] bg-white text-xs font-medium text-[var(--brand-heading)]"
          >
            <SelectValue>{STATUS_LABELS[statusFilter]}</SelectValue>
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="ALL">All Status</SelectItem>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="INACTIVE">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
