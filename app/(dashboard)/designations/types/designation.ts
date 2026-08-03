export type DesignationStatus =
  | "Active"
  | "Inactive";

export interface Designation {
  id: string;

  title: string;

  level: string;

  department: string;

  employees: number;

  status: DesignationStatus;
}