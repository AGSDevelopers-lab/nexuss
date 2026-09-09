export type TaskPriority =
  | "Low"
  | "Medium"
  | "High";

export type TaskStatus =
  | "Todo"
  | "In Progress"
  | "Completed";

export type TaskRecurrenceType =
  | "None"
  | "Daily"
  | "Weekly"
  | "Monthly";

export interface TaskRecurrence {
  type: TaskRecurrenceType;
  interval: number;
  endDate?: string;
}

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

  /**
   * IDs of tasks that must be completed
   * before this task can proceed.
   */
  dependencies: string[];

  /**
   * Recurrence configuration.
   */
  recurrence: TaskRecurrence;

  /**
   * Users who should receive updates
   * about this task.
   */
  watchers: string[];
}