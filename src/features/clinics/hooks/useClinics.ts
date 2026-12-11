import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { clinicsService } from "@/features/clinics/services/clinics.service";
import type { ManagementQueryParams } from "@/types/management";

export function useClinicsQuery(params: ManagementQueryParams) {
  return useQuery({
    queryKey: ["clinics", params],
    queryFn: () => clinicsService.getClinics(params),
    placeholderData: keepPreviousData,
  });
}
