export type EmployeeStatus =
  | "Active"
  | "Inactive"
  | "Probation"
  | "Notice Period";

export type EmploymentType =
  | "Full Time"
  | "Part Time"
  | "Contract";

export type TimelineEventType =
  | "Joining"
  | "Promotion"
  | "Department Change"
  | "Salary Revision"
  | "Achievement";

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  designation: string;
  startDate: string;
  endDate: string;
}

export interface EmployeeDocument {
  id: string;
  name: string;
  type: string;
  uploadedAt: string;
}

export interface AssignedAsset {
  id: string;
  name: string;
  assetId: string;
  assignedAt: string;
}

export interface EmployeeTimelineEvent {
  id: string;
  type: TimelineEventType;
  title: string;
  description: string;
  date: string;
}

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

  emergencyContact: EmergencyContact;

  skills: string[];

  education: Education[];

  workExperience: WorkExperience[];

  documents: EmployeeDocument[];

  assignedAssets: AssignedAsset[];

  timeline: EmployeeTimelineEvent[];
}