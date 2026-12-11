import { env } from "@/config/env";
import { apiClient } from "@/lib/axios";
import { mockFetchDoctors } from "@/services/mock/doctors.mock";
import type { DoctorRecord } from "@/features/doctors/types/doctor.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";

export const doctorsService = {
  async getDoctors(
    params: ManagementQueryParams
  ): Promise<PaginatedResult<DoctorRecord>> {
    if (env.useMockAuth) {
      return mockFetchDoctors(params);
    }
    const { data } = await apiClient.get<PaginatedResult<DoctorRecord>>(
      "/doctors",
      { params }
    );
    return data;
  },
};
