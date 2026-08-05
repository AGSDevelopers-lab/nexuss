export type ProjectStatus =
  | "Planning"
  | "In Progress"
  | "Completed"
  | "On Hold";

export type ProjectPriority =
  | "Low"
  | "Medium"
  | "High";

export interface Project {
  id: string;

  name: string;

  client: string;

  manager: string;

  teamSize: number;

  deadline: string;

  priority: ProjectPriority;

  status: ProjectStatus;
}