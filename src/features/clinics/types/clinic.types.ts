import type { EntityStatus } from "@/types/management";

export interface ClinicRecord {
  id: string;
  clinicName: string;
  specialization: string;
  ownerName: string;
  registrationNumber: string;
  consultationFee: number;
  status: EntityStatus;
  logoUrl?: string;
}
