import type { Task } from "../types/task";

export const tasks: Task[] = [
  {
    id: "1",

    title: "Implement Employee CRUD",

    description:
      "Complete the employee management CRUD APIs and connect them with the admin interface.",

    assignee: "Arjun Mehta",

    project: "HRMS",

    dueDate: "12 Aug 2026",

    priority: "High",

    status: "In Progress",

    estimatedHours: 8,

    actualHours: 6,

    labels: [
      "Backend",
      "Employee",
    ],

    subtasks: [
      {
        id: "1-1",
        title: "Create employee API",
        completed: true,
      },
      {
        id: "1-2",
        title: "Implement update flow",
        completed: false,
      },
    ],

    checklist: [
      {
        id: "c1",
        title: "Validate request payload",
        completed: true,
      },
      {
        id: "c2",
        title: "Add error handling",
        completed: true,
      },
      {
        id: "c3",
        title: "Write API tests",
        completed: false,
      },
    ],

    dependencies: [],

    recurrence: {
      type: "None",
      interval: 1,
    },

    watchers: [
      "HR Admin",
      "Project Manager",
    ],
  },

  {
    id: "2",

    title: "Attendance Dashboard",

    description:
      "Build the attendance overview dashboard with summary cards and employee attendance data.",

    assignee: "Priya Sharma",

    project: "HRMS",

    dueDate: "15 Aug 2026",

    priority: "Medium",

    status: "Todo",

    estimatedHours: 6,

    actualHours: 0,

    labels: [
      "Frontend",
      "Attendance",
    ],

    subtasks: [],

    checklist: [
      {
        id: "c4",
        title: "Attendance summary",
        completed: false,
      },
      {
        id: "c5",
        title: "Attendance chart",
        completed: false,
      },
    ],

    dependencies: [
      "1",
    ],

    recurrence: {
      type: "Weekly",
      interval: 1,
    },

    watchers: [
      "HR Admin",
    ],
  },

  {
    id: "3",

    title: "Leave Approval Workflow",

    description:
      "Implement the leave approval workflow for managers and HR administrators.",

    assignee: "Rahul Verma",

    project: "HRMS",

    dueDate: "09 Aug 2026",

    priority: "High",

    status: "Completed",

    estimatedHours: 5,

    actualHours: 5,

    labels: [
      "Leave",
      "Backend",
    ],

    subtasks: [
      {
        id: "3-1",
        title: "Approval API",
        completed: true,
      },
      {
        id: "3-2",
        title: "Notification integration",
        completed: true,
      },
    ],

    checklist: [
      {
        id: "c6",
        title: "Manager approval",
        completed: true,
      },
      {
        id: "c7",
        title: "HR approval",
        completed: true,
      },
    ],

    dependencies: [],

    recurrence: {
      type: "None",
      interval: 1,
    },

    watchers: [
      "HR Admin",
      "Manager",
    ],
  },
];