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
    subtitle: "Total staff",
    value: 248,
    change: 6.4,
    trend: "up",
    description: "Active workforce",
    footer: "Updated monthly",
    icon: Users,
  },
  {
    id: "attendance",
    title: "Present Today",
    subtitle: "Today’s attendance",
    value: 231,
    change: 2.1,
    trend: "up",
    description: "Employees checked in",
    footer: "As of now",
    icon: CalendarCheck2,
  },
  {
    id: "late",
    title: "Late Arrivals",
    subtitle: "Late arrivals today",
    value: 9,
    change: -3.2,
    trend: "down",
    description: "Compared to yesterday",
    footer: "Compared to yesterday",
    icon: Clock3,
  },
  {
    id: "projects",
    title: "Active Projects",
    subtitle: "Running projects",
    value: 14,
    change: 0,
    trend: "neutral",
    description: "Currently running",
    footer: "Current status",
    icon: BriefcaseBusiness,
  },
];