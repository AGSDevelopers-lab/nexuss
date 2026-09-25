import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { heatmapEmployees } from "../constants/attendance";

import type { AttendanceStatus } from "../types/attendance";

const days = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
];

function getCellClass(status: AttendanceStatus) {
  switch (status) {
    case "Present":
      return "bg-green-500/80";

    case "Late":
      return "bg-yellow-500/80";

    case "Half Day":
      return "bg-orange-500/80";

    case "On Leave":
      return "bg-blue-500/80";

    case "Absent":
      return "bg-red-500/80";

    default:
      return "bg-muted";
  }
}

export function AttendanceHeatmap() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>
            Attendance Heatmap
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Weekly attendance patterns across employees.
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <div className="min-w-155">
            <div className="grid grid-cols-[180px_repeat(5,1fr)] gap-2">
              <div />

              {days.map((day) => (
                <div
                  key={day}
                  className="pb-2 text-center text-xs font-medium text-muted-foreground"
                >
                  {day}
                </div>
              ))}

              {heatmapEmployees.map((employee) => (
                <div
                  key={employee.employeeId}
                  className="contents"
                >
                  <div className="flex items-center text-sm font-medium">
                    {employee.employeeName}
                  </div>

                  {employee.values.map(
                    (status, index) => (
                      <div
                        key={`${employee.employeeId}-${index}`}
                        title={`${employee.employeeName}: ${status}`}
                        className={`h-9 rounded-md ${getCellClass(
                          status,
                        )}`}
                      />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted-foreground">
          <Legend
            className="bg-green-500/80"
            label="Present"
          />

          <Legend
            className="bg-yellow-500/80"
            label="Late"
          />

          <Legend
            className="bg-blue-500/80"
            label="On Leave"
          />

          <Legend
            className="bg-red-500/80"
            label="Absent"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function Legend({
  className,
  label,
}: {
  className: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`h-3 w-3 rounded-sm ${className}`}
      />

      {label}
    </div>
  );
}