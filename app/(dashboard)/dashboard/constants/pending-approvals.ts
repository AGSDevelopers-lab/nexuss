import {
  CalendarClock,
  Clock3,
  Receipt,
} from "lucide-react";

import type { PendingApproval } from "../types/dashboard";

export const pendingApprovals: PendingApproval[] = [
  {
    id: "1",
    title: "Leave Request",
    subtitle: "Sarah Johnson • 3 days",
    status: "leave",
    icon: CalendarClock,
  },
  {
    id: "2",
    title: "Attendance Regularization",
    subtitle: "Michael Brown • Yesterday",
    status: "attendance",
    icon: Clock3,
  },
  {
    id: "3",
    title: "Expense Claim",
    subtitle: "Emma Wilson • ₹4,850",
    status: "expense",
    icon: Receipt,
  },
];