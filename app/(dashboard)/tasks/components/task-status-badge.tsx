import { Badge } from "@/components/ui/badge";

import type {
  TaskPriority,
  TaskStatus,
} from "../types/task";

interface TaskStatusBadgeProps {
  status: TaskStatus;
  priority: TaskPriority;
}

const statusVariant = {
  Todo: "secondary",
  "In Progress": "outline",
  Completed: "default",
} as const;

const priorityClass = {
  High: "text-red-600",
  Medium: "text-yellow-600",
  Low: "text-green-600",
};

export function TaskStatusBadge({
  status,
  priority,
}: TaskStatusBadgeProps) {
  return (
    <div className="flex flex-col items-start gap-1">
      <Badge
        variant={statusVariant[status]}
        className="w-fit"
      >
        {status}
      </Badge>

      <span
        className={`text-xs font-medium ${priorityClass[priority]}`}
      >
        {priority} Priority
      </span>
    </div>
  );
}