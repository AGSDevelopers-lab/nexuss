export type ProjectStatus =
  | "Planning"
  | "In Progress"
  | "Completed"
  | "On Hold";

export type ProjectPriority =
  | "Low"
  | "Medium"
  | "High";

export type ProjectRisk =
  | "Low"
  | "Medium"
  | "High"
  | "Critical";

export interface ProjectMilestone {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
}

export interface ProjectDocument {
  id: string;
  name: string;
  type: string;
  size: string;
}

export interface Project {
  id: string;

  name: string;
  description: string;

  client: string;
  manager: string;

  teamSize: number;

  startDate?: string;
  deadline: string;

  priority: ProjectPriority;
  status: ProjectStatus;
  risk: ProjectRisk;

  progress: number;

  budget: number;
  spent: number;

  milestones: ProjectMilestone[];
  documents: ProjectDocument[];

  /**
   * Archived projects remain in the system and can be restored.
   * This is intentionally separate from lifecycle status.
   */
  isArchived: boolean;
}