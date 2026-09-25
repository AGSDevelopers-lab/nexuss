"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { LeaveRequest } from "../types/leave";

interface LeaveCalendarProps {
  requests: LeaveRequest[];
}

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDate(
  year: number,
  month: number,
  day: number,
) {
  return `${year}-${String(month + 1).padStart(
    2,
    "0",
  )}-${String(day).padStart(2, "0")}`;
}

export function LeaveCalendar({
  requests,
}: LeaveCalendarProps) {
  const year = 2026;
  const month = 7;

  const firstDay = new Date(
    year,
    month,
    1,
  ).getDay();

  const daysInMonth = new Date(
    year,
    month + 1,
    0,
  ).getDate();

  const cells = Array.from(
    {
      length:
        firstDay + daysInMonth,
    },
    (_, index) => {
      if (index < firstDay) {
        return null;
      }

      return index - firstDay + 1;
    },
  );

  const getLeavesForDay = (
    day: number,
  ) => {
    const currentDate = formatDate(
      year,
      month,
      day,
    );

    return requests.filter((leave) => {
      return (
        leave.fromDate <= currentDate &&
        leave.toDate >= currentDate &&
        leave.status === "Approved"
      );
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>
              Leave Calendar
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Company-wide approved leave schedule.
            </p>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              type="button"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <span className="min-w-32 text-center text-sm font-medium">
              {monthNames[month]} {year}
            </span>

            <Button
              variant="ghost"
              size="icon"
              type="button"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-7 overflow-hidden rounded-lg border">
          {[
            "Sun",
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
          ].map((day) => (
            <div
              key={day}
              className="border-b bg-muted/40 p-3 text-center text-xs font-medium text-muted-foreground"
            >
              {day}
            </div>
          ))}

          {cells.map((day, index) => {
            if (!day) {
              return (
                <div
                  key={`empty-${index}`}
                  className="min-h-24 border-b border-r bg-muted/10"
                />
              );
            }

            const dayLeaves =
              getLeavesForDay(day);

            return (
              <div
                key={day}
                className="min-h-24 border-b border-r p-2"
              >
                <span
                  className={`text-xs font-medium ${
                    day === 11
                      ? "flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {day}
                </span>

                <div className="mt-2 space-y-1">
                  {dayLeaves
                    .slice(0, 2)
                    .map((leave) => (
                      <div
                        key={`${leave.id}-${day}`}
                        className="truncate rounded-md bg-primary/10 px-2 py-1 text-[10px] font-medium text-primary"
                        title={`${leave.employeeName} · ${leave.leaveType}`}
                      >
                        {leave.employeeName}
                      </div>
                    ))}

                  {dayLeaves.length > 2 && (
                    <p className="px-1 text-[10px] text-muted-foreground">
                      +{dayLeaves.length - 2} more
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}