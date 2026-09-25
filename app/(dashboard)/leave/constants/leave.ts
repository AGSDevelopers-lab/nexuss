import type {
  DepartmentLeaveSummary,
  LeaveBalance,
  LeaveRequest,
} from "../types/leave";

export const leaveRequests: LeaveRequest[] = [
  {
    id: "1",
    employeeId: "EMP-1001",
    employeeName: "Arjun Mehta",
    department: "Engineering",
    leaveType: "Casual",
    duration: "Full Day",
    fromDate: "2026-08-10",
    toDate: "2026-08-11",
    totalDays: 2,
    reason: "Personal work",
    status: "Pending",
    appliedOn: "2026-08-08",
  },

  {
    id: "2",
    employeeId: "EMP-1002",
    employeeName: "Priya Sharma",
    department: "Human Resources",
    leaveType: "Sick",
    duration: "Full Day",
    fromDate: "2026-08-08",
    toDate: "2026-08-09",
    totalDays: 2,
    reason: "Medical leave",
    status: "Approved",
    appliedOn: "2026-08-07",
    approvedBy: "Admin",
  },

  {
    id: "3",
    employeeId: "EMP-1003",
    employeeName: "Rahul Verma",
    department: "Finance",
    leaveType: "Earned",
    duration: "Full Day",
    fromDate: "2026-08-18",
    toDate: "2026-08-22",
    totalDays: 5,
    reason: "Family vacation",
    status: "Rejected",
    appliedOn: "2026-08-05",
    approvedBy: "Admin",
  },

  {
    id: "4",
    employeeId: "EMP-1004",
    employeeName: "Sneha Roy",
    department: "Engineering",
    leaveType: "Comp-Off",
    duration: "Half Day",
    fromDate: "2026-08-13",
    toDate: "2026-08-13",
    totalDays: 0.5,
    reason: "Compensatory leave",
    status: "Pending",
    appliedOn: "2026-08-10",
  },

  {
    id: "5",
    employeeId: "EMP-1005",
    employeeName: "Amit Das",
    department: "Sales",
    leaveType: "Sick",
    duration: "Full Day",
    fromDate: "2026-08-20",
    toDate: "2026-08-21",
    totalDays: 2,
    reason: "Health recovery",
    status: "Pending",
    appliedOn: "2026-08-10",
  },
];

export const leaveBalances: LeaveBalance[] = [
  {
    employeeId: "EMP-1001",
    employeeName: "Arjun Mehta",
    department: "Engineering",
    casual: 8,
    sick: 6,
    earned: 12,
    compOff: 1,
    totalUsed: 4,
    totalAvailable: 27,
  },

  {
    employeeId: "EMP-1002",
    employeeName: "Priya Sharma",
    department: "Human Resources",
    casual: 7,
    sick: 4,
    earned: 14,
    compOff: 2,
    totalUsed: 5,
    totalAvailable: 27,
  },

  {
    employeeId: "EMP-1003",
    employeeName: "Rahul Verma",
    department: "Finance",
    casual: 10,
    sick: 7,
    earned: 9,
    compOff: 0,
    totalUsed: 8,
    totalAvailable: 26,
  },

  {
    employeeId: "EMP-1004",
    employeeName: "Sneha Roy",
    department: "Engineering",
    casual: 6,
    sick: 8,
    earned: 11,
    compOff: 3,
    totalUsed: 3,
    totalAvailable: 28,
  },
];

export const departmentLeaveSummary: DepartmentLeaveSummary[] = [
  {
    department: "Engineering",
    employees: 18,
    onLeave: 3,
    leaveDays: 24,
    utilization: 18,
  },

  {
    department: "Human Resources",
    employees: 8,
    onLeave: 1,
    leaveDays: 9,
    utilization: 14,
  },

  {
    department: "Finance",
    employees: 12,
    onLeave: 2,
    leaveDays: 15,
    utilization: 16,
  },

  {
    department: "Sales",
    employees: 15,
    onLeave: 1,
    leaveDays: 11,
    utilization: 12,
  },
];