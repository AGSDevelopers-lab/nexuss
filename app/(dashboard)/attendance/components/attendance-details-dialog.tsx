"use client";

import {
  AlertCircle,
  CalendarDays,
  Clock3,
  LogIn,
  LogOut,
  UserRound,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { AttendanceRecord } from "../types/attendance";

import { AttendanceStatusBadge } from "./attendance-status-badge";

interface AttendanceDetailsDialogProps {
  record: AttendanceRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AttendanceDetailsDialog({
  record,
  open,
  onOpenChange,
}: AttendanceDetailsDialogProps) {
  if (!record) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <AttendanceStatusBadge
                status={record.status}
              />

              {record.correctionStatus !== "None" && (
                <span className="rounded-full border px-2.5 py-1 text-xs">
                  Correction:{" "}
                  {record.correctionStatus}
                </span>
              )}
            </div>

            <DialogTitle className="text-2xl">
              {record.employeeName}
            </DialogTitle>

            <DialogDescription>
              {record.employeeId} ·{" "}
              {record.department}
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Attendance information */}
          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Attendance Details
              </h3>

              <p className="text-sm text-muted-foreground">
                Daily attendance and working-hour information.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoCard
                icon={CalendarDays}
                label="Date"
                value={record.date}
              />

              <InfoCard
                icon={Clock3}
                label="Shift"
                value={record.shift}
              />

              <InfoCard
                icon={LogIn}
                label="Check In"
                value={record.checkIn}
              />

              <InfoCard
                icon={LogOut}
                label="Check Out"
                value={record.checkOut}
              />

              <InfoCard
                icon={Clock3}
                label="Working Hours"
                value={record.workingHours}
              />

              <InfoCard
                icon={Clock3}
                label="Overtime"
                value={record.overtimeHours}
              />
            </div>
          </section>

          {/* Attendance exceptions */}
          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Attendance Exceptions
              </h3>

              <p className="text-sm text-muted-foreground">
                Late arrival and early exit information.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">
                  Late Arrival
                </p>

                <p className="mt-1 text-xl font-semibold">
                  {record.lateMinutes} min
                </p>
              </div>

              <div className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">
                  Early Exit
                </p>

                <p className="mt-1 text-xl font-semibold">
                  {record.earlyExitMinutes} min
                </p>
              </div>
            </div>
          </section>

          {/* Notes */}
          {record.notes && (
            <div className="rounded-lg border bg-muted/30 p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                <div>
                  <p className="font-medium">
                    Notes
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {record.notes}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Employee information */}
          <div className="rounded-lg border bg-muted/20 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                <UserRound className="h-4 w-4 text-primary" />
              </div>

              <div>
                <p className="text-sm font-medium">
                  {record.employeeName}
                </p>

                <p className="text-xs text-muted-foreground">
                  {record.employeeId} ·{" "}
                  {record.department}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border p-4">
      <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </div>

      <p className="font-semibold">
        {value || "--"}
      </p>
    </div>
  );
}