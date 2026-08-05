export type LeaveStatus =
  | "Pending"
  | "Approved"
  | "Rejected";

export type LeaveType =
  | "Casual"
  | "Sick"
  | "Earned"
  | "Maternity"
  | "Paternity";

export interface LeaveRequest {
  id: string;

  employeeId: string;

  employeeName: string;

  leaveType: LeaveType;

  fromDate: string;

  toDate: string;

  totalDays: number;

  reason: string;

  status: LeaveStatus;
}