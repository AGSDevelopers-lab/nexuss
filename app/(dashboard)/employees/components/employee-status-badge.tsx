import { Badge } from "@/components/ui/badge";

import type { EmployeeStatus } from "../types/employee";

interface EmployeeStatusBadgeProps {
  status: EmployeeStatus;
}

const variantMap = {
  Active: "default",
  Inactive: "secondary",
  Probation: "outline",
  "Notice Period": "destructive",
} as const;

export function EmployeeStatusBadge({
  status,
}: EmployeeStatusBadgeProps) {
  return (
    <Badge variant={variantMap[status]}>
      {status}
    </Badge>
  );
}