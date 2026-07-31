import type { LeaveBalance } from "../types/dashboard";

export const leaveBalance: LeaveBalance[] = [
  {
    id: "annual",
    label: "Annual Leave",
    remaining: 7,
    total: 12,
    color: "bg-blue-500",
  },
  {
    id: "sick",
    label: "Sick Leave",
    remaining: 4,
    total: 8,
    color: "bg-red-500",
  },
  {
    id: "casual",
    label: "Casual Leave",
    remaining: 2,
    total: 5,
    color: "bg-amber-500",
  },
  {
    id: "compoff",
    label: "Comp Off",
    remaining: 1,
    total: 2,
    color: "bg-emerald-500",
  },
];