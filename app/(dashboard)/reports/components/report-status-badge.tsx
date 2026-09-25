import { Badge } from "@/components/ui/badge";

import type { ReportStatus } from "../types/report";

const variants = {
  Generated: "default",
  Scheduled: "secondary",
  Failed: "destructive",
} as const;

export function ReportStatusBadge({
  status,
}: {
  status: ReportStatus;
}) {
  return (
    <Badge variant={variants[status]}>
      {status}
    </Badge>
  );
}