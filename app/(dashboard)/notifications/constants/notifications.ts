import type { Notification } from "../types/notification";

export const notifications: Notification[] = [
  {
    id: "1",
    title: "Leave Request Submitted",
    message: "Priya Sharma submitted a Sick Leave request.",
    category: "Leave",
    createdAt: "05 Aug 2026 • 10:30 AM",
    status: "Unread",
  },
  {
    id: "2",
    title: "Attendance Updated",
    message: "Today's attendance has been finalized.",
    category: "Attendance",
    createdAt: "05 Aug 2026 • 09:00 AM",
    status: "Read",
  },
  {
    id: "3",
    title: "Task Assigned",
    message: "You have been assigned a new task.",
    category: "Task",
    createdAt: "04 Aug 2026 • 06:15 PM",
    status: "Unread",
  },
];