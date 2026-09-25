import {
  CalendarDays,
  Clock3,
} from "lucide-react";

interface AttendanceHeaderProps {
  title: string;
  description: string;
  onExport: () => void;
  onMarkAttendance: () => void;
  onManageShifts: () => void;
}

export function AttendanceHeader({
  title,
  description,
  onExport,
  onMarkAttendance,
  onManageShifts,
}: AttendanceHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-6 w-6 text-primary" />

          <h1 className="text-3xl font-bold tracking-tight">
            {title}
          </h1>
        </div>

        <p className="text-muted-foreground">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onManageShifts}
          className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          <Clock3 className="h-4 w-4" />
          Manage Shifts
        </button>

        <button
          type="button"
          onClick={onExport}
          className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          Export
        </button>

        <button
          type="button"
          onClick={onMarkAttendance}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Mark Attendance
        </button>
      </div>
    </div>
  );
}