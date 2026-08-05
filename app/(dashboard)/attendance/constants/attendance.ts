import type { AttendanceRecord } from "../types/attendance";

export const attendanceRecords: AttendanceRecord[] = [
  {
    id: "1",
    employeeId: "EMP-1001",
    employeeName: "Arjun Mehta",
    department: "Engineering",
    checkIn: "09:05 AM",
    checkOut: "06:10 PM",
    workingHours: "09h 05m",
    date: "05 Aug 2026",
    status: "Present",
  },
  {
    id: "2",
    employeeId: "EMP-1002",
    employeeName: "Priya Sharma",
    department: "HR",
    checkIn: "09:45 AM",
    checkOut: "06:00 PM",
    workingHours: "08h 15m",
    date: "05 Aug 2026",
    status: "Late",
  },
  {
    id: "3",
    employeeId: "EMP-1003",
    employeeName: "Rahul Verma",
    department: "Finance",
    checkIn: "--",
    checkOut: "--",
    workingHours: "--",
    date: "05 Aug 2026",
    status: "On Leave",
  },
];