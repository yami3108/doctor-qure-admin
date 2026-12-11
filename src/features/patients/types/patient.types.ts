import type { EntityStatus } from "@/types/management";

export interface PatientRecord {
  id: string;
  patientName: string;
  mobileNumber: string;
  registrationDate: string;
  totalAppointments: number;
  status: EntityStatus;
}
