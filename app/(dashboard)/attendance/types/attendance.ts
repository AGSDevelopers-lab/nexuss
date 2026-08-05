export type AttendanceStatus =
  | "Present"
  | "Absent"
  | "Late"
  | "Half Day"
  | "On Leave";

export interface AttendanceRecord {
  id: string;

  employeeId: string;

  employeeName: string;

  department: string;

  checkIn: string;

  checkOut: string;

  workingHours: string;

  date: string;

  status: AttendanceStatus;
}