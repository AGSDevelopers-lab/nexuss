"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import { activities } from "../constants/activities";
import { DashboardSection } from "./dashboard-section";
import { ActivityItem } from "./activity-item";

export function RecentActivity() {
  return (
    <DashboardSection
      title="Recent Activity"
      description="Latest updates across your organization"
      action={
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/notifications" />}
        >
          View All
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      }
    >
      <div className="space-y-2">
        {activities.slice(0, 5).map((activity) => (
          <ActivityItem
            key={activity.id}
            activity={activity}
          />
        ))}
      </div>
    </DashboardSection>
  );
}