"use client";

import {
  BarChart3,
  Clock3,
  TrendingUp,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { AttendanceRecord } from "../types/attendance";

interface AttendanceAnalyticsProps {
  records: AttendanceRecord[];
}

interface DepartmentStat {
  department: string;
  total: number;
  attended: number;
  attendanceRate: number;
}

function parseHours(value: string) {
  const match =
    value.match(/(\d+)h(?:\s*(\d+)m)?/i);

  if (!match) {
    return 0;
  }

  return (
    Number(match[1] ?? 0) +
    Number(match[2] ?? 0) / 60
  );
}

export function AttendanceAnalytics({
  records,
}: AttendanceAnalyticsProps) {
  const total =
    records.length;

  const attended =
    records.filter(
      (record) =>
        record.status === "Present" ||
        record.status === "Late" ||
        record.status === "Half Day",
    ).length;

  const absent =
    records.filter(
      (record) =>
        record.status === "Absent",
    ).length;

  const late =
    records.filter(
      (record) =>
        record.lateMinutes > 0,
    ).length;

  const totalLateMinutes =
    records.reduce(
      (sum, record) =>
        sum + record.lateMinutes,
      0,
    );

  const totalOvertime =
    records.reduce(
      (sum, record) =>
        sum +
        parseHours(
          record.overtimeHours,
        ),
      0,
    );

  const workingHourValues =
    records
      .map((record) =>
        parseHours(
          record.workingHours,
        ),
      )
      .filter((value) => value > 0);

  const averageWorkingHours =
    workingHourValues.length > 0
      ? workingHourValues.reduce(
          (sum, value) =>
            sum + value,
          0,
        ) /
        workingHourValues.length
      : 0;

  const attendanceRate =
    total > 0
      ? Math.round(
          (attended / total) * 100,
        )
      : 0;

  const departments =
    Array.from(
      new Set(
        records.map(
          (record) =>
            record.department,
        ),
      ),
    ).map(
      (department): DepartmentStat => {
        const departmentRecords =
          records.filter(
            (record) =>
              record.department ===
              department,
          );

        const departmentAttended =
          departmentRecords.filter(
            (record) =>
              record.status ===
                "Present" ||
              record.status ===
                "Late" ||
              record.status ===
                "Half Day",
          ).length;

        return {
          department,
          total:
            departmentRecords.length,
          attended:
            departmentAttended,
          attendanceRate:
            departmentRecords.length >
            0
              ? Math.round(
                  (departmentAttended /
                    departmentRecords.length) *
                    100,
                )
              : 0,
        };
      },
    );

  const trendData = [
    {
      label: "Present",
      value:
        records.filter(
          (record) =>
            record.status ===
            "Present",
        ).length,
    },
    {
      label: "Late",
      value: late,
    },
    {
      label: "On Leave",
      value:
        records.filter(
          (record) =>
            record.status ===
            "On Leave",
        ).length,
    },
    {
      label: "Absent",
      value: absent,
    },
  ];

  const maxTrend = Math.max(
    ...trendData.map(
      (item) => item.value,
    ),
    1,
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle>
              Attendance Analytics
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Workforce attendance performance and operational trends.
            </p>
          </div>

          <BarChart3 className="h-5 w-5 text-primary" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Attendance Rate"
            value={`${attendanceRate}%`}
            description="Employees with attendance"
          />

          <MetricCard
            label="Average Workday"
            value={`${averageWorkingHours.toFixed(
              1,
            )}h`}
            description="Average working hours"
          />

          <MetricCard
            label="Late Minutes"
            value={`${totalLateMinutes}`}
            description="Total late-arrival minutes"
          />

          <MetricCard
            label="Overtime"
            value={`${totalOvertime.toFixed(
              1,
            )}h`}
            description="Total overtime hours"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border p-5">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />

              <h3 className="font-semibold">
                Attendance Distribution
              </h3>
            </div>

            <div className="mt-5 space-y-4">
              {trendData.map(
                (item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>
                        {item.label}
                      </span>

                      <span className="font-medium">
                        {item.value}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{
                          width: `${Math.round(
                            (item.value /
                              maxTrend) *
                              100,
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="rounded-xl border p-5">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />

              <h3 className="font-semibold">
                Department Performance
              </h3>
            </div>

            <div className="mt-5 space-y-4">
              {departments.map(
                (department) => (
                  <div
                    key={
                      department.department
                    }
                  >
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                      <div>
                        <p className="font-medium">
                          {
                            department.department
                          }
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {
                            department.attended
                          }{" "}
                          /{" "}
                          {
                            department.total
                          }{" "}
                          attended
                        </p>
                      </div>

                      <span className="font-semibold">
                        {
                          department.attendanceRate
                        }
                        %
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{
                          width: `${department.attendanceRate}%`,
                        }}
                      />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Clock3 className="h-4 w-4" />
            </div>

            <div>
              <p className="text-sm font-medium">
                Exceptions
              </p>

              <p className="text-xs text-muted-foreground">
                {late} employee
                {late === 1
                  ? ""
                  : "s"} with late
                arrivals
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
              <TrendingUp className="h-4 w-4" />
            </div>

            <div>
              <p className="text-sm font-medium">
                Workforce Coverage
              </p>

              <p className="text-xs text-muted-foreground">
                {attended} of{" "}
                {total} records have
                attendance
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MetricCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-xs text-muted-foreground">
        {label}
      </p>

      <p className="mt-1 text-2xl font-bold">
        {value}
      </p>

      <p className="mt-1 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}