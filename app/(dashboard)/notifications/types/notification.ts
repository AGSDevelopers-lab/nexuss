export type NotificationStatus = "Unread" | "Read";

export type NotificationCategory =
  | "Attendance"
  | "Leave"
  | "Project"
  | "Task"
  | "Employee"
  | "System";

export type NotificationPriority = "Low" | "Medium" | "High";

export interface Notification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  createdAt: string;
  status: NotificationStatus;
}