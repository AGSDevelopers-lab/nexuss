import { Badge } from "@/components/ui/badge";

import type { LeaveStatus } from "../types/leave";

interface LeaveStatusBadgeProps {
  status: LeaveStatus;
}

const variantMap = {
  Pending: "secondary",
  Approved: "default",
  Rejected: "destructive",
  Cancelled: "outline",
} as const;

export function LeaveStatusBadge({
  status,
}: LeaveStatusBadgeProps) {
  return (
    <Badge variant={variantMap[status]}>
      {status}
    </Badge>
  );
}