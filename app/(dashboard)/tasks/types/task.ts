export type TaskPriority =
  | "Low"
  | "Medium"
  | "High";

export type TaskStatus =
  | "Todo"
  | "In Progress"
  | "Completed";

export interface Task {
  id: string;

  title: string;

  assignee: string;

  project: string;

  dueDate: string;

  priority: TaskPriority;

  status: TaskStatus;
}