export type EmployeeStatus =
  | "Active"
  | "Inactive"
  | "Probation"
  | "Notice Period";

export type EmploymentType =
  | "Full Time"
  | "Part Time"
  | "Contract";

export interface Employee {
  id: string;

  employeeId: string;

  firstName: string;

  lastName: string;

  email: string;

  department: string;

  designation: string;

  manager: string;

  employmentType: EmploymentType;

  workLocation: string;

  joinDate: string;

  status: EmployeeStatus;
}