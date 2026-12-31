import {
  Clock3,
  LogIn,
  LogOut,
  TrendingUp,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Progress } from "@/components/ui/progress";

interface AttendanceOverviewProps {
  present: number;
  late: number;
  absent: number;
  onLeave: number;
  attendancePercentage: number;
}

export function AttendanceOverview({
  present,
  late,
  absent,
  onLeave,
  attendancePercentage,
}: AttendanceOverviewProps) {
  const total =
    present + late + absent + onLeave;

  const getPercentage = (value: number) =>
    total > 0
      ? Math.round((value / total) * 100)
      : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>
                Attendance Overview
              </CardTitle>

              <p className="mt-1 text-sm text-muted-foreground">
                Today&apos;s workforce attendance distribution.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-primary">
              <TrendingUp className="h-4 w-4" />
              {attendancePercentage}%
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Present</span>

              <span className="font-medium">
                {present}
              </span>
            </div>

            <Progress
              value={getPercentage(present)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Late</span>

              <span className="font-medium">
                {late}
              </span>
            </div>

            <Progress
              value={getPercentage(late)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>On Leave</span>

              <span className="font-medium">
                {onLeave}
              </span>
            </div>

            <Progress
              value={getPercentage(onLeave)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Absent</span>

              <span className="font-medium">
                {absent}
              </span>
            </div>

            <Progress
              value={getPercentage(absent)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Activity</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-500/10 p-2 text-green-500">
                <LogIn className="h-4 w-4" />
              </div>

              <div>
                <p className="text-sm font-medium">
                  Check-ins
                </p>

                <p className="text-xs text-muted-foreground">
                  Employees checked in
                </p>
              </div>
            </div>

            <span className="font-semibold">
              {present + late}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/10 p-2 text-blue-500">
                <LogOut className="h-4 w-4" />
              </div>

              <div>
                <p className="text-sm font-medium">
                  Check-outs
                </p>

                <p className="text-xs text-muted-foreground">
                  Completed workday
                </p>
              </div>
            </div>

            <span className="font-semibold">
              {present}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-yellow-500/10 p-2 text-yellow-500">
                <Clock3 className="h-4 w-4" />
              </div>

              <div>
                <p className="text-sm font-medium">
                  Late Arrivals
                </p>

                <p className="text-xs text-muted-foreground">
                  Require attention
                </p>
              </div>
            </div>

            <span className="font-semibold">
              {late}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}