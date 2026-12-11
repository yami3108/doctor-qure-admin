import type { PatientRecord } from "@/features/patients/types/patient.types";
import type { ManagementQueryParams, PaginatedResult } from "@/types/management";
import { queryMockCollection } from "./query-helper";

export const MOCK_PATIENTS: PatientRecord[] = [
  { id: "1232", patientName: "Aarav Sharma", mobileNumber: "+91 98765 43210", registrationDate: "12 Jan 2026", totalAppointments: 5, status: "ACTIVE" },
  { id: "1233", patientName: "Priya Nair", mobileNumber: "+91 98234 11223", registrationDate: "14 Jan 2026", totalAppointments: 2, status: "INACTIVE" },
  { id: "1234", patientName: "Rohan Verma", mobileNumber: "+91 97654 33445", registrationDate: "18 Jan 2026", totalAppointments: 8, status: "ACTIVE" },
  { id: "1235", patientName: "Ananya Iyer", mobileNumber: "+91 99112 55667", registrationDate: "21 Jan 2026", totalAppointments: 1, status: "INACTIVE" },
  { id: "1236", patientName: "Vikram Patel", mobileNumber: "+91 98450 77889", registrationDate: "25 Jan 2026", totalAppointments: 6, status: "ACTIVE" },
  { id: "1237", patientName: "Sneha Kulkarni", mobileNumber: "+91 96321 44556", registrationDate: "29 Jan 2026", totalAppointments: 3, status: "INACTIVE" },
  { id: "1238", patientName: "Karthik Reddy", mobileNumber: "+91 98801 99001", registrationDate: "02 Feb 2026", totalAppointments: 11, status: "ACTIVE" },
  { id: "1239", patientName: "Meera Joshi", mobileNumber: "+91 97123 66778", registrationDate: "05 Feb 2026", totalAppointments: 4, status: "ACTIVE" },
  { id: "1240", patientName: "Aditya Rao", mobileNumber: "+91 98987 12345", registrationDate: "09 Feb 2026", totalAppointments: 2, status: "INACTIVE" },
  { id: "1241", patientName: "Divya Menon", mobileNumber: "+91 99456 78901", registrationDate: "11 Feb 2026", totalAppointments: 7, status: "ACTIVE" },
  { id: "1242", patientName: "Siddharth Gupta", mobileNumber: "+91 98111 22334", registrationDate: "15 Feb 2026", totalAppointments: 3, status: "INACTIVE" },
  { id: "1243", patientName: "Neha Deshmukh", mobileNumber: "+91 97412 88990", registrationDate: "18 Feb 2026", totalAppointments: 9, status: "ACTIVE" },
  { id: "1244", patientName: "Arjun Malhotra", mobileNumber: "+91 98220 34567", registrationDate: "22 Feb 2026", totalAppointments: 5, status: "ACTIVE" },
  { id: "1245", patientName: "Kavya Krishnan", mobileNumber: "+91 99001 45678", registrationDate: "26 Feb 2026", totalAppointments: 1, status: "INACTIVE" },
  { id: "1246", patientName: "Rahul Choudhary", mobileNumber: "+91 97310 56789", registrationDate: "01 Mar 2026", totalAppointments: 4, status: "ACTIVE" },
  { id: "1247", patientName: "Pooja Bansal", mobileNumber: "+91 98675 67890", registrationDate: "04 Mar 2026", totalAppointments: 6, status: "ACTIVE" },
  { id: "1248", patientName: "Nikhil Saxena", mobileNumber: "+91 99887 76543", registrationDate: "07 Mar 2026", totalAppointments: 2, status: "INACTIVE" },
  { id: "1249", patientName: "Ritika Agarwal", mobileNumber: "+91 98190 87654", registrationDate: "10 Mar 2026", totalAppointments: 10, status: "ACTIVE" },
  { id: "1250", patientName: "Manish Tiwari", mobileNumber: "+91 97555 43219", registrationDate: "14 Mar 2026", totalAppointments: 3, status: "INACTIVE" },
  { id: "1251", patientName: "Shruti Hegde", mobileNumber: "+91 98444 98765", registrationDate: "17 Mar 2026", totalAppointments: 5, status: "ACTIVE" },
  { id: "1252", patientName: "Deepak Bhatia", mobileNumber: "+91 99222 11122", registrationDate: "20 Mar 2026", totalAppointments: 7, status: "ACTIVE" },
  { id: "1253", patientName: "Ishita Chatterjee", mobileNumber: "+91 98333 22233", registrationDate: "24 Mar 2026", totalAppointments: 2, status: "INACTIVE" },
  { id: "1254", patientName: "Varun Kapoor", mobileNumber: "+91 97666 33344", registrationDate: "27 Mar 2026", totalAppointments: 8, status: "ACTIVE" },
  { id: "1255", patientName: "Tanvi Shetty", mobileNumber: "+91 98555 44455", registrationDate: "30 Mar 2026", totalAppointments: 4, status: "ACTIVE" },
];

export async function mockFetchPatients(
  params: ManagementQueryParams
): Promise<PaginatedResult<PatientRecord>> {
  return queryMockCollection(
    MOCK_PATIENTS,
    params,
    (item) => `${item.id} ${item.patientName} ${item.mobileNumber} ${item.registrationDate}`,
    (item, sortBy) => {
      switch (sortBy) {
        case "id":
          return Number(item.id);
        case "patientName":
          return item.patientName;
        case "totalAppointments":
          return item.totalAppointments;
        case "status":
          return item.status;
        default:
          return item.id;
      }
    }
  );
}
