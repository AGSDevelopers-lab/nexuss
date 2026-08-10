export type ReportStatus =
  | "Generated"
  | "Scheduled"
  | "Failed";

export type ReportCategory =
  | "Attendance"
  | "Leave"
  | "Department"
  | "Employee Productivity"
  | "Project Performance"
  | "Custom";

export type ReportFormat = "PDF" | "Excel";

export interface Report {
  id: string;
  name: string;
  category: ReportCategory;
  generatedBy: string;
  generatedOn: string;
  status: ReportStatus;
  format: ReportFormat;
}