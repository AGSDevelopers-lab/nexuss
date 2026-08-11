export type AttendanceStatus =
  | "Present"
  | "Absent"
  | "Late"
  | "Half Day"
  | "On Leave";

export type CorrectionStatus =
  | "None"
  | "Pending"
  | "Approved"
  | "Rejected";

export interface AttendanceRecord {
  id: string;

  employeeId: string;
  employeeName: string;
  department: string;

  shift: string;

  date: string;

  checkIn: string;
  checkOut: string;

  workingHours: string;
  overtimeHours: string;

  lateMinutes: number;
  earlyExitMinutes: number;

  status: AttendanceStatus;

  correctionStatus: CorrectionStatus;

  notes?: string;
}

export interface AttendanceHeatmapEmployee {
  employeeId: string;
  employeeName: string;
  values: AttendanceStatus[];
}