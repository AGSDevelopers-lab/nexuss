import type { Report } from "../types/report";

export const reports: Report[] = [
  {
    id: "1",
    name: "Monthly Attendance Report",
    category: "Attendance",
    generatedBy: "Admin",
    generatedOn: "05 Aug 2026",
    status: "Generated",
  },
  {
    id: "2",
    name: "Leave Summary",
    category: "Leave",
    generatedBy: "HR",
    generatedOn: "03 Aug 2026",
    status: "Scheduled",
  },
  {
    id: "3",
    name: "Employee Performance",
    category: "Performance",
    generatedBy: "Manager",
    generatedOn: "01 Aug 2026",
    status: "Failed",
  },
];