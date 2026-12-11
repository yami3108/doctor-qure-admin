import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import { mockFetchPatients } from "@/services/mock/patients.mock";
import type { PatientRecord } from "@/features/patients/types/patient.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";

export const patientsService = {
  async getPatients(
    params: ManagementQueryParams
  ): Promise<PaginatedResult<PatientRecord>> {
    if (env.useMockAuth) {
      return mockFetchPatients(params);
    }
    const { data } = await apiClient.get<PaginatedResult<PatientRecord>>(
      "/patients",
      { params }
    );
    return data;
  },
};
