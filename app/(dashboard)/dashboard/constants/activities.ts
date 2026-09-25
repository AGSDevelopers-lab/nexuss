import {
  CalendarCheck2,
  BriefcaseBusiness,
  UserPlus,
  Plane,
} from "lucide-react";

import type { ActivityItem } from "../types/dashboard";

export const activities: ActivityItem[] = [
  {
    id: "1",
    title: "Priya Sharma checked in",
    description: "Attendance marked at 09:02 AM",
    timestamp: "2 min ago",
    type: "attendance",
    icon: CalendarCheck2,
  },
  {
    id: "2",
    title: "Rahul Singh requested leave",
    description: "Annual Leave • 3 days",
    timestamp: "8 min ago",
    type: "leave",
    icon: Plane,
  },
  {
    id: "3",
    title: "Project Alpha updated",
    description: "Milestone completed",
    timestamp: "25 min ago",
    type: "project",
    icon: BriefcaseBusiness,
  },
  {
    id: "4",
    title: "Ananya joined Engineering",
    description: "Employee onboarding completed",
    timestamp: "1 hour ago",
    type: "employee",
    icon: UserPlus,
  },
];