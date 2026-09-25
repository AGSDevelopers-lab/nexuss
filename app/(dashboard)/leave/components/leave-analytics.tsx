import {
  BarChart3,
  Building2,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Progress } from "@/components/ui/progress";

import {
  departmentLeaveSummary,
} from "../constants/leave";

export function LeaveAnalytics() {
  const leaveTypes = [
    {
      name: "Casual Leave",
      value: 38,
    },

    {
      name: "Sick Leave",
      value: 27,
    },

    {
      name: "Earned Leave",
      value: 21,
    },

    {
      name: "Comp-Off",
      value: 9,
    },

    {
      name: "Other",
      value: 5,
    },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <BarChart3 className="h-4 w-4 text-primary" />
            </div>

            <div>
              <CardTitle>
                Leave Analytics
              </CardTitle>

              <p className="mt-1 text-sm text-muted-foreground">
                Leave usage by type this year.
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {leaveTypes.map((item) => (
            <div
              key={item.name}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-sm">
                <span>
                  {item.name}
                </span>

                <span className="font-medium">
                  {item.value}%
                </span>
              </div>

              <Progress
                value={item.value}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10">
              <Building2 className="h-4 w-4 text-blue-500" />
            </div>

            <div>
              <CardTitle>
                Department Overview
              </CardTitle>

              <p className="mt-1 text-sm text-muted-foreground">
                Leave utilization across departments.
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {departmentLeaveSummary.map(
            (department) => (
              <div
                key={department.department}
                className="rounded-lg border p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium">
                      {department.department}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {department.employees} employees ·{" "}
                      {department.onLeave} currently on leave
                    </p>
                  </div>

                  <span className="text-sm font-semibold">
                    {department.utilization}%
                  </span>
                </div>

                <Progress
                  value={department.utilization}
                  className="mt-3"
                />

                <p className="mt-2 text-xs text-muted-foreground">
                  {department.leaveDays} leave days used
                </p>
              </div>
            ),
          )}
        </CardContent>
      </Card>
    </div>
  );
}