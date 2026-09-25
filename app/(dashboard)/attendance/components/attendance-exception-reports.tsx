"use client";

import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { AttendanceRecord } from "../types/attendance";

interface AttendanceExceptionReportsProps {
  records: AttendanceRecord[];
}

export function AttendanceExceptionReports({
  records,
}: AttendanceExceptionReportsProps) {
  const lateRecords = records.filter(
    (record) =>
      record.lateMinutes > 0,
  );

  const earlyExitRecords = records.filter(
    (record) =>
      record.earlyExitMinutes > 0,
  );

  const totalLateMinutes =
    lateRecords.reduce(
      (total, record) =>
        total + record.lateMinutes,
      0,
    );

  const totalEarlyExitMinutes =
    earlyExitRecords.reduce(
      (total, record) =>
        total + record.earlyExitMinutes,
      0,
    );

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>
            Attendance Exception Reports
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Review late arrivals and early exits requiring attention.
          </p>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-yellow-500" />

              <p className="text-xs text-muted-foreground">
                Late Employees
              </p>
            </div>

            <p className="mt-1 text-2xl font-bold">
              {lateRecords.length}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2">
              <ArrowDownRight className="h-4 w-4 text-yellow-500" />

              <p className="text-xs text-muted-foreground">
                Late Minutes
              </p>
            </div>

            <p className="mt-1 text-2xl font-bold">
              {totalLateMinutes}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2">
              <ArrowUpRight className="h-4 w-4 text-orange-500" />

              <p className="text-xs text-muted-foreground">
                Early Exit Employees
              </p>
            </div>

            <p className="mt-1 text-2xl font-bold">
              {earlyExitRecords.length}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-orange-500" />

              <p className="text-xs text-muted-foreground">
                Early Exit Minutes
              </p>
            </div>

            <p className="mt-1 text-2xl font-bold">
              {totalEarlyExitMinutes}
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ReportTable
            title="Late Arrival Report"
            subtitle="Employees who arrived after the allowed shift start time."
            emptyMessage="No late arrival records."
            records={lateRecords}
            valueKey="late"
          />

          <ReportTable
            title="Early Exit Report"
            subtitle="Employees who checked out before the expected shift end."
            emptyMessage="No early exit records."
            records={earlyExitRecords}
            valueKey="early"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function ReportTable({
  title,
  subtitle,
  emptyMessage,
  records,
  valueKey,
}: {
  title: string;
  subtitle: string;
  emptyMessage: string;
  records: AttendanceRecord[];
  valueKey: "late" | "early";
}) {
  return (
    <div className="rounded-xl border">
      <div className="border-b p-4">
        <h3 className="font-semibold">
          {title}
        </h3>

        <p className="mt-1 text-xs text-muted-foreground">
          {subtitle}
        </p>
      </div>

      {records.length === 0 ? (
        <div className="p-8 text-center">
          <p className="font-medium">
            {emptyMessage}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-130 text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="px-3 py-3 font-medium">
                  Employee
                </th>

                <th className="px-3 py-3 font-medium">
                  Department
                </th>

                <th className="px-3 py-3 font-medium">
                  Date
                </th>

                <th className="px-3 py-3 font-medium">
                  Shift
                </th>

                <th className="px-3 py-3 font-medium">
                  Difference
                </th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => {
                const difference =
                  valueKey === "late"
                    ? record.lateMinutes
                    : record.earlyExitMinutes;

                return (
                  <tr
                    key={`${valueKey}-${record.id}`}
                    className="border-b last:border-0"
                  >
                    <td className="px-3 py-3">
                      <p className="font-medium">
                        {record.employeeName}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {record.employeeId}
                      </p>
                    </td>

                    <td className="px-3 py-3">
                      {record.department}
                    </td>

                    <td className="px-3 py-3 whitespace-nowrap">
                      {record.date}
                    </td>

                    <td className="px-3 py-3">
                      {record.shift}
                    </td>

                    <td className="px-3 py-3 font-semibold">
                      {difference} min
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}