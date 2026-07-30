import {
  Building2,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";

import type { WorkforceMetric } from "../types/dashboard";

export const workforceMetrics: WorkforceMetric[] = [
  {
    id: "departments",
    label: "Departments",
    value: "12",
    icon: Building2,
  },
  {
    id: "new-hires",
    label: "New Hires",
    value: "18",
    icon: UserPlus,
  },
  {
    id: "remote",
    label: "Remote Staff",
    value: "64",
    icon: Users,
  },
  {
    id: "attendance",
    label: "Attendance",
    value: "93%",
    icon: TrendingUp,
  },
];