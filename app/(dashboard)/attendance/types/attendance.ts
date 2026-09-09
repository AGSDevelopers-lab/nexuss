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

export type ShiftStatus = "Active" | "Inactive";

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

export interface AttendanceShift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  breakDuration: number;
  gracePeriod: number;
  workingHours: number;
  assignedEmployees: number;
  status: ShiftStatus;
}