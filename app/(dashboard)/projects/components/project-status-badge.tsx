import { Badge } from "@/components/ui/badge";

import type {
  ProjectPriority,
  ProjectStatus,
} from "../types/project";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  priority: ProjectPriority;
}

const statusVariant = {
  Planning: "secondary",
  "In Progress": "outline",
  Completed: "default",
  "On Hold": "destructive",
} as const;

const priorityColor = {
  High: "text-red-500",
  Medium: "text-yellow-500",
  Low: "text-green-500",
};

export function ProjectStatusBadge({
  status,
  priority,
}: ProjectStatusBadgeProps) {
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