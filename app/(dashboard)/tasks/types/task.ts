export type TaskPriority =
  | "Low"
  | "Medium"
  | "High";

export type TaskStatus =
  | "Todo"
  | "In Progress"
  | "Completed";

export type TaskRecurrence =
  | "None"
  | "Daily"
  | "Weekly"
  | "Monthly";

export interface TaskChecklistItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface TaskSubtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  project: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  estimatedHours: number;
  actualHours: number;
  labels: string[];
  checklist: TaskChecklistItem[];
  subtasks: TaskSubtask[];
  dependency?: string;
  recurrence?: TaskRecurrence;
  watchers?: string[];
}