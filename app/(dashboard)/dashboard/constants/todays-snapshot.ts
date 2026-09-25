import {
  UserCheck,
  UserX,
  House,
  Clock3,
  CalendarMinus,
} from "lucide-react";

import type { SnapshotMetric } from "../types/dashboard";

export const todaysSnapshot: SnapshotMetric[] = [
  {
    id: "present",
    label: "Present",
    value: 231,
    icon: UserCheck,
    color: "text-emerald-600",
  },
  {
    id: "absent",
    label: "Absent",
    value: 17,
    icon: UserX,
    color: "text-red-600",
  },
  {
    id: "remote",
    label: "Remote",
    value: 64,
    icon: House,
    color: "text-blue-600",
  },
  {
    id: "late",
    label: "Late",
    value: 9,
    icon: Clock3,
    color: "text-amber-600",
  },
  {
    id: "leave",
    label: "On Leave",
    value: 14,
    icon: CalendarMinus,
    color: "text-violet-600",
  },
];