import {
  BriefcaseBusiness,
  CircleCheckBig,
  UserX,
  ClipboardList,
} from "lucide-react";

import type { DashboardStat } from "../types/dashboard";

export const stats: DashboardStat[] = [
  {
    id: "employees",
    title: "Employees",
    subtitle: "Workforce count",
    value: 248,
    change: 6.4,
    trend: "up",
    description: "+14 employees this month",
    footer: "Active workforce",
    icon: BriefcaseBusiness,
  },
  {
    id: "present",
    title: "Present Today",
    subtitle: "Attendance",
    value: 231,
    change: 2.1,
    trend: "up",
    description: "93% attendance today",
    footer: "Employees checked in",
    icon: CircleCheckBig,
  },
  {
    id: "absent",
    title: "Absent Today",
    subtitle: "Current absences",
    value: 17,
    change: -1.8,
    trend: "down",
    description: "6.8% of workforce",
    footer: "Requires follow-up",
    icon: UserX,
  },
  {
    id: "tasks",
    title: "Tasks Due Today",
    subtitle: "Task overview",
    value: 26,
    change: 0,
    trend: "neutral",
    description: "8 overdue tasks",
    footer: "Needs attention",
    icon: ClipboardList,
  },
];