import { useCallback, useState } from "react";
import type {
  ManagementQueryParams,
  SortDirection,
  StatusFilter,
} from "@/types/management";

export function useManagementTableState(defaultPageSize = 10) {
  const [search, setSearchState] = useState("");
  const [status, setStatusState] = useState<StatusFilter>("ALL");
  const [sortBy, setSortBy] = useState<string | undefined>(undefined);
  const [sortDir, setSortDir] = useState<SortDirection>("asc");
  const [page, setPage] = useState(1);

  const setSearch = useCallback((value: string) => {
    setSearchState(value);
    setPage(1);
  }, []);

  const setStatus = useCallback((value: StatusFilter) => {
    setStatusState(value);
    setPage(1);
  }, []);

  const toggleSort = useCallback(
    (columnKey: string) => {
      if (sortBy === columnKey) {
        setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
      } else {
        setSortBy(columnKey);
        setSortDir("asc");
      }
      setPage(1);
    },
    [sortBy]
  );

  const queryParams: ManagementQueryParams = {
    search,
    status,
    sortBy,
    sortDir,
    page,
    pageSize: defaultPageSize,
  };

  return {
    queryParams,
    search,
    status,
    sortBy,
    sortDir,
    page,
    setSearch,
    setStatus,
    toggleSort,
    setPage,
  };
}
