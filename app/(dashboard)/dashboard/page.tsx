import { format } from "date-fns";

import {
  AttendanceTrend,
  DashboardHeader,
  LeaveDistribution,
  Notifications,
  PendingApprovals,
  QuickActions,
  RecentActivity,
  StatsGrid,
  UpcomingEvents,
  WorkforceOverview,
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

      {/* Primary Dashboard Widgets */}
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentActivity />
        </div>

        <div className="space-y-6">
          <PendingApprovals />
          <QuickActions />
        </div>
      </div>

      {/* Secondary Dashboard Widgets */}
      <div className="grid gap-6 lg:grid-cols-2">
        <UpcomingEvents />
        <WorkforceOverview />
      </div>

      {/* Analytics */}
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AttendanceTrend />
        </div>

        <LeaveDistribution />
      </div>

      {/* Notifications */}
      <Notifications />
    </div>
  );
}