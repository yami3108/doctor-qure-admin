import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { patientsService } from "@/features/patients/services/patients.service";
import type { ManagementQueryParams } from "@/types/management";

export function usePatientsQuery(params: ManagementQueryParams) {
  return useQuery({
    queryKey: ["patients", params],
    queryFn: () => patientsService.getPatients(params),
    placeholderData: keepPreviousData,
  });
}
