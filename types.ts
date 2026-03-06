export type UserRole = 'NURSE' | 'DOCTOR' | 'ADMIN' | 'HEAD_DOCTOR';

export type ViewState = 'DASHBOARD' | 'PATIENT_DETAIL';

export type PatientStatus = 'Active' | 'ReadyForDoctorApproval' | 'ReadyForAdminConfirm' | 'Discharged' | 'Deceased';

export interface TemperatureRecord {
  date: string;
  time: string;
  value: number;
  note?: string;
}

export interface VisitRecord {
  date: string;
  time: string;
  doctorName: string;
  notes: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  bedNumber: string;
  admissionDate: string;
  status: PatientStatus;
  feverFreeDays: number;
  temperatures: TemperatureRecord[];
  visits: VisitRecord[];
}

export interface AppData {
  patients: Patient[];
  totalBeds: number;
}
