import type { LeaveRequest } from "../types/leave";

export const leaveRequests: LeaveRequest[] = [
  {
    id: "1",
    employeeId: "EMP-1001",
    employeeName: "Arjun Mehta",
    leaveType: "Casual",
    fromDate: "10 Aug 2026",
    toDate: "11 Aug 2026",
    totalDays: 2,
    reason: "Personal work",
    status: "Pending",
  },
  {
    id: "2",
    employeeId: "EMP-1002",
    employeeName: "Priya Sharma",
    leaveType: "Sick",
    fromDate: "08 Aug 2026",
    toDate: "09 Aug 2026",
    totalDays: 2,
    reason: "Medical leave",
    status: "Approved",
  },
  {
    id: "3",
    employeeId: "EMP-1003",
    employeeName: "Rahul Verma",
    leaveType: "Earned",
    fromDate: "18 Aug 2026",
    toDate: "22 Aug 2026",
    totalDays: 5,
    reason: "Family vacation",
    status: "Rejected",
  },
];