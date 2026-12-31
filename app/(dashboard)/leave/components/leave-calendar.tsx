"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { toIsoDateString } from "@/lib/date-utils";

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
  const today = new Date();
  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth();
  const todayDay = today.getDate();

  const [viewCursor, setViewCursor] = useState(() => ({
    year: 2026,
    month: 7,
  }));
  const { year, month } = viewCursor;

  const goPrevMonth = () => {
    setViewCursor((curr) =>
      curr.month === 0
        ? { year: curr.year - 1, month: 11 }
        : { year: curr.year, month: curr.month - 1 },
    );
  };

  const goNextMonth = () => {
    setViewCursor((curr) =>
      curr.month === 11
        ? { year: curr.year + 1, month: 0 }
        : { year: curr.year, month: curr.month + 1 },
    );
  };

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
      const from = toIsoDateString(leave.fromDate);
      const to = toIsoDateString(leave.toDate);
      return (
        Boolean(from && to) &&
        from <= currentDate &&
        to >= currentDate &&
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
              aria-label="Previous month"
              onClick={goPrevMonth}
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
              aria-label="Next month"
              onClick={goNextMonth}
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
                    day === todayDay &&
                    month === todayMonth &&
                    year === todayYear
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