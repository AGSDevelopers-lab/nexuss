import type {
  ProjectPriority,
  ProjectRisk,
  ProjectStatus,
} from "./project";

export interface ProjectTemplateMilestone {
  id: string;
  title: string;
}

export interface ProjectTemplate {
  id: string;

  name: string;
  description: string;

  defaultClient: string;
  defaultPriority: ProjectPriority;
  defaultRisk: ProjectRisk;
  defaultStatus: ProjectStatus;

  defaultBudget: number;
  defaultTeamSize: number;

  milestones: ProjectTemplateMilestone[];
}