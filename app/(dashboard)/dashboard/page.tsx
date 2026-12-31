import { format } from "date-fns";

export const dynamic = "force-dynamic";

import {
  AttendanceTrend,
  Celebrations,
  DashboardHeader,
  LeaveDistribution,
  Notifications,
  PendingApprovals,
  QuickActions,
  RecentActivity,
  StatsGrid,
  TodaysSchedule,
  TodaysSnapshot,
  UpcomingEvents,
  WorkforceOverview,
  LeaveBalanceSummary,
} from "./components";

export default function DashboardPage() {
  const currentDate = format(
    new Date(),
    "EEEE, dd MMMM yyyy"
  );

  return (
    <div className="space-y-8">
      <DashboardHeader currentDate={currentDate} />

      <StatsGrid />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <RecentActivity />
          <TodaysSnapshot />
        </div>

        <div className="space-y-6">
          <PendingApprovals />
          <QuickActions />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <UpcomingEvents />
        <WorkforceOverview />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AttendanceTrend />
        <LeaveDistribution />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TodaysSchedule />
        <Celebrations />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Notifications />
        <LeaveBalanceSummary />
      </div>
    </div>
  );
}