import { Badge } from "@/components/ui/badge";

import type { NotificationStatus } from "../types/notification";

interface NotificationStatusBadgeProps {
  status: NotificationStatus;
}

const variants = {
  Read: "secondary",
  Unread: "default",
} as const;

export function NotificationStatusBadge({
  status,
}: NotificationStatusBadgeProps) {
  return (
    <Badge variant={variants[status]}>
      {status}
    </Badge>
  );
}