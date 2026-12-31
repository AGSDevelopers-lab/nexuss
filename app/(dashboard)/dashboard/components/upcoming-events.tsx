"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

import { upcomingEvents } from "../constants/events";
import { DashboardSection } from "./dashboard-section";
import { EventItem } from "./event-item";

export function UpcomingEvents() {
  return (
    <DashboardSection
      title="Upcoming Events"
      description="Holidays, birthdays and meetings"
      action={
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href="/organization/holiday-calendar" />}
        >
          Calendar
        </Button>
      }
    >
      <div className="space-y-3">
        {upcomingEvents.map((event) => (
          <EventItem
            key={event.id}
            event={event}
          />
        ))}
      </div>
    </DashboardSection>
  );
}