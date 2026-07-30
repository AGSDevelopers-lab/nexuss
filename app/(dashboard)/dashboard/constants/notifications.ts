import {
  AlertCircle,
  CalendarClock,
  Cake,
  ClipboardCheck,
} from "lucide-react";

import type { NotificationItem } from "../types/dashboard";

export const notifications: NotificationItem[] = [
  {
    id: "leave",
    title: "3 Leave Requests Pending",
    description: "Awaiting manager approval",
    icon: ClipboardCheck,
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: "attendance",
    title: "2 Attendance Corrections",
    description: "Employees requested regularization",
    icon: AlertCircle,
    color: "bg-red-100 text-red-600",
  },
  {
    id: "payroll",
    title: "Payroll Closes Tomorrow",
    description: "Finalize attendance records",
    icon: CalendarClock,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "birthday",
    title: "Birthday Today",
    description: "Wish Priya Sharma",
    icon: Cake,
    color: "bg-pink-100 text-pink-600",
  },
];