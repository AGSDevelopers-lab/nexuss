export type DepartmentStatus =
  | "Active"
  | "Inactive";

export interface Department {
  id: string;

  name: string;

  code: string;

  manager: string;

  employees: number;

  location: string;

  status: DepartmentStatus;

  assignedProjects: number;

  budget: number;

  spent: number;

  performance: number;
}