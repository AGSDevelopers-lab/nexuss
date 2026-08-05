export type ReportStatus =
  | "Generated"
  | "Scheduled"
  | "Failed";

export interface Report {
  id: string;

  name: string;

  category: string;

  generatedBy: string;

  generatedOn: string;

  status: ReportStatus;
}