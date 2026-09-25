import { Badge } from "@/components/ui/badge";

import type {
  NotificationPriority,
  NotificationStatus,
} from "../types/notification";

interface NotificationStatusBadgeProps {
  status: NotificationStatus;
  priority: NotificationPriority;
}

const statusVariants = {
  Read: "secondary",
  Unread: "default",
} as const;

const priorityVariants = {
  Low: "secondary",
  Medium: "outline",
  High: "destructive",
} as const;

export function NotificationStatusBadge({
  status,
  priority,
}: NotificationStatusBadgeProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant={statusVariants[status]}>
        {status}
      </Badge>

      <Badge variant={priorityVariants[priority]}>
        {priority}
      </Badge>
    </div>
  );
}