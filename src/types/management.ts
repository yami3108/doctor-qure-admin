export type EntityStatus = "ACTIVE" | "INACTIVE";

export type StatusFilter = "ALL" | EntityStatus;

export type SortDirection = "asc" | "desc";

export interface ManagementQueryParams {
  search: string;
  status: StatusFilter;
  sortBy?: string;
  sortDir?: SortDirection;
  page: number;
  pageSize: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
