import type { Task } from "../types/task";

export const tasks: Task[] = [
  {
    id: "1",
    title: "Implement Employee CRUD",
    assignee: "Arjun Mehta",
    project: "HRMS",
    dueDate: "12 Aug 2026",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "2",
    title: "Attendance Dashboard",
    assignee: "Priya Sharma",
    project: "HRMS",
    dueDate: "15 Aug 2026",
    priority: "Medium",
    status: "Todo",
  },
  {
    id: "3",
    title: "Leave Approval Workflow",
    assignee: "Rahul Verma",
    project: "HRMS",
    dueDate: "09 Aug 2026",
    priority: "High",
    status: "Completed",
  },
];