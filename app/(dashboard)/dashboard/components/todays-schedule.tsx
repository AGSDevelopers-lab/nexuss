import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { todaysSchedule } from "../constants/todays-schedule";
import { DashboardSection } from "./dashboard-section";
import { ScheduleItemCard } from "./schedule-item";

export function TodaysSchedule() {
  return (
    <DashboardSection
      title="Today's Schedule"
      description="Meetings, interviews and important sessions"
      action={
        <Link
          href="/leave"
          className="flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          View Calendar
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      {todaysSchedule.length === 0 ? (
        <div className="flex h-36 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
          No scheduled events for today.
        </div>
      ) : (
        <div className="space-y-4">
          {todaysSchedule.map((item, index) => (
            <ScheduleItemCard
              key={item.id}
              item={item}
              isNext={index === 0}
            />
          ))}
        </div>
      )}
    </DashboardSection>
  );
}