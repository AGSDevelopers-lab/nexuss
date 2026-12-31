"use client";

import {
  CalendarDays,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AttendanceToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;

  period: string;
  onPeriodChange: (value: string) => void;

  department: string;
  onDepartmentChange: (value: string) => void;

  shift: string;
  onShiftChange: (value: string) => void;

  status: string;
  onStatusChange: (value: string) => void;
}

const PERIOD_LABELS: Record<string, string> = {
  today: "Today",
  week: "This Week",
  month: "This Month",
};

export function AttendanceToolbar({
  search,
  onSearchChange,
  period,
  onPeriodChange,
  department,
  onDepartmentChange,
  shift,
  onShiftChange,
  status,
  onStatusChange,
}: AttendanceToolbarProps) {
  return (
    <div className="space-y-3">
      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          placeholder="Search employees, departments..."
          className="h-10 pl-10"
        />
      </div>

      <div className="flex flex-col gap-2 rounded-xl border bg-card p-3 sm:flex-row sm:flex-wrap">
        <Select
          value={period}
          items={PERIOD_LABELS}
          onValueChange={(value) =>
            onPeriodChange(value ?? "today")
          }
        >
          <SelectTrigger className="w-full sm:w-40">
            <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={department}
          onValueChange={(value) =>
            onDepartmentChange(value ?? "All Departments")
          }
        >
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="All Departments">
              All Departments
            </SelectItem>
            <SelectItem value="Engineering">
              Engineering
            </SelectItem>
            <SelectItem value="HR">HR</SelectItem>
            <SelectItem value="Finance">
              Finance
            </SelectItem>
            <SelectItem value="Marketing">
              Marketing
            </SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={shift}
          onValueChange={(value) =>
            onShiftChange(value ?? "All Shifts")
          }
        >
          <SelectTrigger className="w-full sm:w-40">
            <SlidersHorizontal className="mr-2 h-4 w-4 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="All Shifts">
              All Shifts
            </SelectItem>
            <SelectItem value="General">General</SelectItem>
            <SelectItem value="Morning">Morning</SelectItem>
            <SelectItem value="Evening">Evening</SelectItem>
            <SelectItem value="Night">Night</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={status}
          onValueChange={(value) =>
            onStatusChange(value ?? "All Status")
          }
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="All Status">
              All Status
            </SelectItem>
            <SelectItem value="Present">Present</SelectItem>
            <SelectItem value="Late">Late</SelectItem>
            <SelectItem value="Half Day">
              Half Day
            </SelectItem>
            <SelectItem value="On Leave">
              On Leave
            </SelectItem>
            <SelectItem value="Absent">Absent</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}