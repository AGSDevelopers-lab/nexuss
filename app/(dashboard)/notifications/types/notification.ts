export type NotificationStatus =
  | "Unread"
  | "Read";

export type NotificationCategory =
  | "Attendance"
  | "Leave"
  | "Project"
  | "Task"
  | "Employee"
  | "System";

export interface Notification {
  id: string;

  title: string;

  message: string;

  category: NotificationCategory;

  createdAt: string;

  status: NotificationStatus;
}