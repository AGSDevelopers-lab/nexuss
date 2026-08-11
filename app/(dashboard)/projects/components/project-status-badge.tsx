import { Badge } from "@/components/ui/badge";

import type {
  ProjectPriority,
  ProjectRisk,
  ProjectStatus,
} from "../types/project";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  priority: ProjectPriority;
  risk?: ProjectRisk;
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

const riskColor = {
  Low: "text-green-500",
  Medium: "text-yellow-500",
  High: "text-orange-500",
  Critical: "text-red-500",
};

export function ProjectStatusBadge({
  status,
  priority,
  risk,
}: ProjectStatusBadgeProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant={statusVariant[status]}>
        {status}
      </Badge>

      <span
        className={`text-xs font-medium ${priorityColor[priority]}`}
      >
        {priority}
      </span>

      {risk && (
        <span
          className={`text-xs font-medium ${riskColor[risk]}`}
        >
          {risk} Risk
        </span>
      )}
    </div>
  );
}