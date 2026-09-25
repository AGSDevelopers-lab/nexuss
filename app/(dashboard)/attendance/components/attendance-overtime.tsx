"use client";

import {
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

interface AttendanceOvertimeProps {
  records: AttendanceRecord[];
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

function formatHours(value: number) {
  const hours = Math.floor(value);
  const minutes = Math.round(
    (value - hours) * 60,
  );

  return `${String(hours).padStart(
    2,
    "0",
  )}h ${String(minutes).padStart(
    2,
    "0",
  )}m`;
}

export function AttendanceOvertime({
  records,
}: AttendanceOvertimeProps) {
  const overtimeRecords = records.filter(
    (record) =>
      parseHours(record.overtimeHours) > 0,
  );

  const totalOvertime =
    overtimeRecords.reduce(
      (total, record) =>
        total +
        parseHours(record.overtimeHours),
      0,
    );

  const averageOvertime =
    overtimeRecords.length > 0
      ? totalOvertime /
        overtimeRecords.length
      : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle>
              Overtime Tracking
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Employee overtime activity and accumulated extra hours.
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <TrendingUp className="h-4 w-4" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">
              Overtime Employees
            </p>

            <p className="mt-1 text-2xl font-bold">
              {overtimeRecords.length}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">
              Total Overtime
            </p>

            <p className="mt-1 text-2xl font-bold">
              {formatHours(totalOvertime)}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">
              Average Per Employee
            </p>

            <p className="mt-1 text-2xl font-bold">
              {formatHours(averageOvertime)}
            </p>
          </div>
        </div>

        {overtimeRecords.length === 0 ? (
          <div className="rounded-lg border border-dashed p-8 text-center">
            <Clock3 className="mx-auto h-5 w-5 text-muted-foreground" />

            <p className="mt-2 font-medium">
              No overtime records
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Employees with overtime will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-175 text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="px-3 py-3 font-medium">
                    Employee
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Department
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Shift
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Date
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Working Hours
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Overtime
                  </th>
                </tr>
              </thead>

              <tbody>
                {overtimeRecords.map(
                  (record) => (
                    <tr
                      key={record.id}
                      className="border-b last:border-0"
                    >
                      <td className="px-3 py-4">
                        <p className="font-medium">
                          {record.employeeName}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {record.employeeId}
                        </p>
                      </td>

                      <td className="px-3 py-4">
                        {record.department}
                      </td>

                      <td className="px-3 py-4">
                        {record.shift}
                      </td>

                      <td className="px-3 py-4">
                        {record.date}
                      </td>

                      <td className="px-3 py-4">
                        {record.workingHours}
                      </td>

                      <td className="px-3 py-4 font-semibold text-primary">
                        {record.overtimeHours}
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}