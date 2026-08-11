export type LeaveStatus =
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Cancelled";

export type LeaveType =
  | "Casual"
  | "Sick"
  | "Earned"
  | "Maternity"
  | "Paternity"
  | "Comp-Off";

export type LeaveDuration =
  | "Full Day"
  | "Half Day";

export interface LeaveRequest {
  id: string;

  employeeId: string;

  employeeName: string;

  department: string;

  leaveType: LeaveType;

  duration: LeaveDuration;

  fromDate: string;

  toDate: string;

  totalDays: number;

  reason: string;

  status: LeaveStatus;

  appliedOn: string;

  approvedBy?: string;
}

export interface LeaveBalance {
  employeeId: string;

  employeeName: string;

  department: string;

  casual: number;

  sick: number;

  earned: number;

  compOff: number;

  totalUsed: number;

  totalAvailable: number;
}

export interface DepartmentLeaveSummary {
  department: string;

  employees: number;

  onLeave: number;

  leaveDays: number;

  utilization: number;
}

export interface LeaveCalendarEvent {
  id: string;

  employeeName: string;

  department: string;

  leaveType: LeaveType;

  fromDate: string;

  toDate: string;

  status: LeaveStatus;
}