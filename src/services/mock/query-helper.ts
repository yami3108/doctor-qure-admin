import type {
  EntityStatus,
  ManagementQueryParams,
  PaginatedResult,
} from "@/types/management";

export function queryMockCollection<T extends { status: EntityStatus }>(
  items: T[],
  params: ManagementQueryParams,
  getSearchableText: (item: T) => string,
  getSortValue?: (item: T, sortBy: string) => string | number
): PaginatedResult<T> {
  const normalizedSearch = params.search.trim().toLowerCase();

  let filtered = items.filter((item) => {
    if (params.status !== "ALL" && item.status !== params.status) {
      return false;
    }
    if (
      normalizedSearch &&
      !getSearchableText(item).toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }
    return true;
  });

  if (params.sortBy && getSortValue) {
    const sortBy = params.sortBy;
    const dir = params.sortDir === "desc" ? -1 : 1;
    filtered = [...filtered].sort((a, b) => {
      const valA = getSortValue(a, sortBy);
      const valB = getSortValue(b, sortBy);
      if (typeof valA === "number" && typeof valB === "number") {
        return (valA - valB) * dir;
      }
      return String(valA).localeCompare(String(valB)) * dir;
    });
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));
  const safePage = Math.min(Math.max(1, params.page), totalPages);
  const start = (safePage - 1) * params.pageSize;

  return {
    items: filtered.slice(start, start + params.pageSize),
    total,
    page: safePage,
    pageSize: params.pageSize,
    totalPages,
  };
}
