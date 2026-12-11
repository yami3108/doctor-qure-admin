import type { EntityStatus } from "@/types/management";

export interface DoctorRecord {
  id: string;
  doctorName: string;
  specialization: string;
  experience: string;
  experienceYears: number;
  registrationNumber: string;
  consultationFee: number;
  status: EntityStatus;
  avatarUrl?: string;
}
