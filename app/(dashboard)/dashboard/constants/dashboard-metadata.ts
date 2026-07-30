import {
  BriefcaseBusiness,
  CalendarCheck2,
  Clock3,
  Users,
} from "lucide-react";

import type { DashboardStat } from "../types/dashboard";

export const dashboardStats: DashboardStat[] = [
  {
    id: "employees",
    title: "Employees",
    value: 248,
    change: 6.4,
    trend: "up",
    description: "Active workforce",
    icon: Users,
  },
  {
    id: "attendance",
    title: "Present Today",
    value: 231,
    change: 2.1,
    trend: "up",
    description: "Employees checked in",
    icon: CalendarCheck2,
  },
  {
    id: "late",
    title: "Late Arrivals",
    value: 9,
    change: -3.2,
    trend: "down",
    description: "Compared to yesterday",
    icon: Clock3,
  },
  {
    id: "projects",
    title: "Active Projects",
    value: 14,
    change: 0,
    trend: "neutral",
    description: "Currently running",
    icon: BriefcaseBusiness,
  },
];