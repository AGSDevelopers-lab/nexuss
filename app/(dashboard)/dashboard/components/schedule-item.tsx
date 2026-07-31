import {
  CalendarClock,
  ClipboardCheck,
  GraduationCap,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { ScheduleItem } from "../types/dashboard";

interface ScheduleItemCardProps {
  item: ScheduleItem;
  isNext?: boolean;
}

export function ScheduleItemCard({
  item,
  isNext,
}: ScheduleItemCardProps) {
  const iconMap = {
    meeting: CalendarClock,
    interview: Users,
    review: ClipboardCheck,
    training: GraduationCap,
  };

  const Icon = iconMap[item.type];

  return (
    <div className="rounded-xl border p-4 transition-colors hover:bg-accent/30 hover:border-primary/20">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-primary/10 p-2">
            <Icon className="h-5 w-5 text-primary" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="font-medium">{item.title}</p>
              {isNext && (
                <Badge variant="default" className="h-5 px-2 text-[10px]">
                  NEXT
                </Badge>
              )}
            </div>

            <p className="text-sm text-muted-foreground">
              {item.description}
            </p>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Users className="h-3.5 w-3.5" />
            <span>{item.attendees}</span>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        {item.startTime} — {item.endTime}
      </div>
    </div>
  );
}