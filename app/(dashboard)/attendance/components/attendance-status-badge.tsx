import { Badge } from "@/components/ui/badge";

import type { AttendanceStatus } from "../types/attendance";

interface AttendanceStatusBadgeProps {
  status: AttendanceStatus;
}

const variantMap = {
  Present: "default",
  Late: "secondary",
  "Half Day": "outline",
  Absent: "destructive",
  "On Leave": "outline",
} as const;

export function AttendanceStatusBadge({
  status,
}: AttendanceStatusBadgeProps) {
  return (
    <Badge variant={variantMap[status]}>
      {status}
    </Badge>
  );
}