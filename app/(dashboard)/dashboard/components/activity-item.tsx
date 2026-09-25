import { cn } from "@/lib/utils";

import type { ActivityItem as ActivityItemType } from "../types/dashboard";

interface ActivityItemProps {
  activity: ActivityItemType;
}

const activityTypeStyles = {
  attendance: "bg-emerald-500/10 text-emerald-500",
  employee: "bg-blue-500/10 text-blue-500",
  leave: "bg-amber-500/10 text-amber-500",
  project: "bg-violet-500/10 text-violet-500",
} as const;

export function ActivityItem({
  activity,
}: ActivityItemProps) {
  const Icon = activity.icon;

  return (
    <div className="flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-muted/40">
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full",
          activityTypeStyles[activity.type]
        )}
      >
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-medium">
          {activity.title}
        </h4>

        <p className="mt-1 text-sm text-muted-foreground">
          {activity.description}
        </p>
      </div>

      <span className="whitespace-nowrap text-xs text-muted-foreground">
        {activity.timestamp}
      </span>
    </div>
  );
}