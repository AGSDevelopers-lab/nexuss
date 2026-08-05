import { Badge } from "@/components/ui/badge";

import type { TaskPriority, TaskStatus } from "../types/task";

interface TaskStatusBadgeProps {
  status: TaskStatus;
  priority: TaskPriority;
}

const statusVariant = {
  Todo: "secondary",
  "In Progress": "outline",
  Completed: "default",
} as const;

const priorityColor = {
  High: "text-red-500",
  Medium: "text-yellow-500",
  Low: "text-green-500",
};

export function TaskStatusBadge({
  status,
  priority,
}: TaskStatusBadgeProps) {
  return (
    <div className="flex flex-col gap-1">
      <Badge variant={statusVariant[status]}>
        {status}
      </Badge>

      <span
        className={`text-xs font-medium ${priorityColor[priority]}`}
      >
        {priority} Priority
      </span>
    </div>
  );
}