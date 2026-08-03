export type EmployeeStatus =
  | "Active"
  | "Inactive"
  | "Probation"
  | "Notice Period";

export interface Employee {
  id: string;

  employeeId: string;

  firstName: string;

  lastName: string;

  email: string;

  department: string;

  designation: string;

  manager: string;

  employmentType:
    | "Full Time"
    | "Part Time"
    | "Contract";

  workLocation: string;

  joinDate: string;

  status: EmployeeStatus;
}