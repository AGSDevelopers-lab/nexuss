import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "1",
    name: "HRMS Admin Portal",
    description:
      "Build and maintain the administration portal for the workforce management platform.",
    client: "Internal",
    manager: "Rahul Verma",
    teamSize: 8,
    deadline: "30 Sep 2026",
    startDate: "01 Jul 2026",
    priority: "High",
    status: "In Progress",
    progress: 68,
    budget: 450000,
    spent: 295000,
    risk: "Medium",

    milestones: [
      {
        id: "m1",
        title: "UI Implementation",
        dueDate: "15 Aug 2026",
        completed: true,
      },
      {
        id: "m2",
        title: "Backend Integration",
        dueDate: "31 Aug 2026",
        completed: false,
      },
      {
        id: "m3",
        title: "Production Release",
        dueDate: "30 Sep 2026",
        completed: false,
      },
    ],

    documents: [
      {
        id: "d1",
        name: "Project Requirements.pdf",
        type: "PDF",
        size: "2.4 MB",
      },
      {
        id: "d2",
        name: "Technical Specification.docx",
        type: "DOCX",
        size: "1.1 MB",
      },
    ],

    isArchived: false,
  },

  {
    id: "2",
    name: "Employee Mobile App",
    description:
      "Mobile application for employee attendance, leave and task management.",
    client: "AGS",
    manager: "Priya Sharma",
    teamSize: 5,
    deadline: "15 Oct 2026",
    startDate: "10 Aug 2026",
    priority: "Medium",
    status: "Planning",
    progress: 18,
    budget: 300000,
    spent: 42000,
    risk: "Low",

    milestones: [
      {
        id: "m4",
        title: "Product Planning",
        dueDate: "20 Aug 2026",
        completed: true,
      },
      {
        id: "m5",
        title: "UI/UX Design",
        dueDate: "05 Sep 2026",
        completed: false,
      },
      {
        id: "m6",
        title: "Development",
        dueDate: "30 Sep 2026",
        completed: false,
      },
    ],

    documents: [
      {
        id: "d3",
        name: "Mobile App Brief.pdf",
        type: "PDF",
        size: "980 KB",
      },
    ],

    isArchived: false,
  },

  {
    id: "3",
    name: "Payroll Automation",
    description:
      "Automate payroll processing, salary calculations and payroll reporting.",
    client: "Internal",
    manager: "Arjun Mehta",
    teamSize: 4,
    deadline: "25 Aug 2026",
    startDate: "15 Jun 2026",
    priority: "High",
    status: "On Hold",
    progress: 42,
    budget: 250000,
    spent: 132000,
    risk: "High",

    milestones: [
      {
        id: "m7",
        title: "Payroll Architecture",
        dueDate: "30 Jun 2026",
        completed: true,
      },
      {
        id: "m8",
        title: "Salary Engine",
        dueDate: "10 Aug 2026",
        completed: false,
      },
    ],

    documents: [
      {
        id: "d4",
        name: "Payroll Requirements.pdf",
        type: "PDF",
        size: "1.8 MB",
      },
    ],

    isArchived: false,
  },

  {
    id: "4",
    name: "Attendance Analytics",
    description:
      "Build attendance analytics and reporting capabilities for HR teams.",
    client: "Internal",
    manager: "Priya Sharma",
    teamSize: 6,
    deadline: "20 Sep 2026",
    startDate: "20 Jul 2026",
    priority: "Medium",
    status: "In Progress",
    progress: 54,
    budget: 200000,
    spent: 97000,
    risk: "Low",

    milestones: [
      {
        id: "m9",
        title: "Data Pipeline",
        dueDate: "15 Aug 2026",
        completed: true,
      },
      {
        id: "m10",
        title: "Analytics Dashboard",
        dueDate: "05 Sep 2026",
        completed: false,
      },
    ],

    documents: [],

    isArchived: false,
  },

  {
    id: "5",
    name: "Leave Management Upgrade",
    description:
      "Improve leave workflows, balances, approval flows and leave analytics.",
    client: "Internal",
    manager: "Rahul Verma",
    teamSize: 3,
    deadline: "05 Aug 2026",
    startDate: "01 Jun 2026",
    priority: "Low",
    status: "Completed",
    progress: 100,
    budget: 150000,
    spent: 142000,
    risk: "Low",

    milestones: [
      {
        id: "m11",
        title: "Workflow Upgrade",
        dueDate: "15 Jul 2026",
        completed: true,
      },
      {
        id: "m12",
        title: "Testing",
        dueDate: "30 Jul 2026",
        completed: true,
      },
      {
        id: "m13",
        title: "Release",
        dueDate: "05 Aug 2026",
        completed: true,
      },
    ],

    documents: [
      {
        id: "d5",
        name: "Release Notes.pdf",
        type: "PDF",
        size: "650 KB",
      },
    ],

    isArchived: false,
  },
];