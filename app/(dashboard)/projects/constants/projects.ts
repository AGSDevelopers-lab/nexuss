import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "1",
    name: "HRMS Admin Portal",
    client: "Internal",
    manager: "Rahul Verma",
    teamSize: 8,
    deadline: "30 Sep 2026",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "2",
    name: "Employee Mobile App",
    client: "AGS",
    manager: "Priya Sharma",
    teamSize: 5,
    deadline: "15 Oct 2026",
    priority: "Medium",
    status: "Planning",
  },
  {
    id: "3",
    name: "Payroll Automation",
    client: "Internal",
    manager: "Arjun Mehta",
    teamSize: 4,
    deadline: "25 Aug 2026",
    priority: "High",
    status: "On Hold",
  },
];