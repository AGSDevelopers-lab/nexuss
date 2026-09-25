"use client";

import {
  useEffect,
  useState,
} from "react";

import { CalendarPlus } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  AttendanceRecord,
  AttendanceStatus,
  CorrectionStatus,
} from "../types/attendance";

interface AttendanceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  record?: AttendanceRecord | null;

  onSave: (
    record: AttendanceRecord,
  ) => void;
}

export function AttendanceDialog({
  open,
  onOpenChange,
  record,
  onSave,
}: AttendanceDialogProps) {
  const isEditing =
    Boolean(record);

  const [employeeId, setEmployeeId] =
    useState("");

  const [employeeName, setEmployeeName] =
    useState("");

  const [department, setDepartment] =
    useState("Engineering");

  const [shift, setShift] =
    useState("General");

  const [date, setDate] =
    useState("");

  const [checkIn, setCheckIn] =
    useState("");

  const [checkOut, setCheckOut] =
    useState("");

  const [status, setStatus] =
    useState<AttendanceStatus>(
      "Present",
    );

  const [overtime, setOvertime] =
    useState("0");

  const [notes, setNotes] =
    useState("");

  useEffect(() => {
    if (record) {
      setEmployeeId(
        record.employeeId,
      );

      setEmployeeName(
        record.employeeName,
      );

      setDepartment(
        record.department,
      );

      setShift(record.shift);

      setDate(
        record.date,
      );

      setCheckIn(
        record.checkIn === "--"
          ? ""
          : record.checkIn,
      );

      setCheckOut(
        record.checkOut === "--"
          ? ""
          : record.checkOut,
      );

      setStatus(record.status);

      setOvertime(
        record.overtimeHours ===
          "--"
          ? "0"
          : record.overtimeHours,
      );

      setNotes(
        record.notes ?? "",
      );
    } else {
      setEmployeeId("");
      setEmployeeName("");
      setDepartment("Engineering");
      setShift("General");
      setDate("");
      setCheckIn("");
      setCheckOut("");
      setStatus("Present");
      setOvertime("0");
      setNotes("");
    }
  }, [record, open]);

  const calculateWorkingHours =
    () => {
      if (
        !checkIn ||
        !checkOut
      ) {
        return "--";
      }

      const parseTime = (
        value: string,
      ) => {
        const match =
          value.match(
            /^(\d{1,2}):(\d{2})$/,
          );

        if (!match) {
          return null;
        }

        return (
          Number(match[1]) * 60 +
          Number(match[2])
        );
      };

      const start =
        parseTime(checkIn);

      const end =
        parseTime(checkOut);

      if (
        start === null ||
        end === null ||
        end <= start
      ) {
        return "--";
      }

      const totalMinutes =
        end - start;

      const hours =
        Math.floor(
          totalMinutes / 60,
        );

      const minutes =
        totalMinutes % 60;

      return `${String(hours).padStart(
        2,
        "0",
      )}h ${String(minutes).padStart(
        2,
        "0",
      )}m`;
    };

  const formatOvertime =
    () => {
      const numericValue =
        Number(overtime);

      if (
        !Number.isFinite(
          numericValue,
        ) ||
        numericValue <= 0
      ) {
        return "00h 00m";
      }

      const hours =
        Math.floor(
          numericValue,
        );

      const minutes =
        Math.round(
          (numericValue - hours) *
            60,
        );

      return `${String(hours).padStart(
        2,
        "0",
      )}h ${String(minutes).padStart(
        2,
        "0",
      )}m`;
    };

  const handleSave = () => {
    if (
      !employeeId.trim() ||
      !employeeName.trim() ||
      !date
    ) {
      return;
    }

    const workingHours =
      calculateWorkingHours();

    const normalizedCheckIn =
      checkIn || "--";

    const normalizedCheckOut =
      checkOut || "--";

    const newRecord: AttendanceRecord = {
      id:
        record?.id ??
        `attendance-${Date.now()}`,

      employeeId:
        employeeId.trim(),

      employeeName:
        employeeName.trim(),

      department,

      shift,

      date,

      checkIn:
        normalizedCheckIn,

      checkOut:
        normalizedCheckOut,

      workingHours,

      overtimeHours:
        formatOvertime(),

      lateMinutes:
        record?.lateMinutes ?? 0,

      earlyExitMinutes:
        record?.earlyExitMinutes ?? 0,

      status,

      correctionStatus:
        record?.correctionStatus ??
        ("None" as CorrectionStatus),

      notes:
        notes.trim() || undefined,
    };

    onSave(newRecord);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            {!isEditing && (
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CalendarPlus className="h-4 w-4" />
              </div>
            )}

            <div>
              <DialogTitle>
                {isEditing
                  ? "Edit Attendance"
                  : "Mark Attendance"}
              </DialogTitle>

              <DialogDescription>
                {isEditing
                  ? "Update the employee attendance record."
                  : "Record attendance, shift and working hours for an employee."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="grid gap-5 py-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Employee ID</Label>

            <Input
              value={employeeId}
              onChange={(event) =>
                setEmployeeId(
                  event.target.value,
                )
              }
              placeholder="EMP-1001"
            />
          </div>

          <div className="space-y-2">
            <Label>Employee Name</Label>

            <Input
              value={employeeName}
              onChange={(event) =>
                setEmployeeName(
                  event.target.value,
                )
              }
              placeholder="Arjun Mehta"
            />
          </div>

          <div className="space-y-2">
            <Label>Department</Label>

            <Select
              value={department}
              onValueChange={(value) =>
                setDepartment(
                  value ??
                    "Engineering",
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Engineering">
                  Engineering
                </SelectItem>

                <SelectItem value="HR">
                  HR
                </SelectItem>

                <SelectItem value="Finance">
                  Finance
                </SelectItem>

                <SelectItem value="Marketing">
                  Marketing
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Shift</Label>

            <Select
              value={shift}
              onValueChange={(value) =>
                setShift(
                  value ?? "General",
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="General">
                  General
                </SelectItem>

                <SelectItem value="Morning">
                  Morning
                </SelectItem>

                <SelectItem value="Evening">
                  Evening
                </SelectItem>

                <SelectItem value="Night">
                  Night
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Date</Label>

            <Input
              type="date"
              value={date}
              onChange={(event) =>
                setDate(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Status</Label>

            <Select
              value={status}
              onValueChange={(value) =>
                setStatus(
                  value as AttendanceStatus,
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Present">
                  Present
                </SelectItem>

                <SelectItem value="Late">
                  Late
                </SelectItem>

                <SelectItem value="Half Day">
                  Half Day
                </SelectItem>

                <SelectItem value="On Leave">
                  On Leave
                </SelectItem>

                <SelectItem value="Absent">
                  Absent
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Check In</Label>

            <Input
              type="time"
              value={checkIn}
              onChange={(event) =>
                setCheckIn(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Check Out</Label>

            <Input
              type="time"
              value={checkOut}
              onChange={(event) =>
                setCheckOut(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>
              Overtime
            </Label>

            <Input
              type="number"
              min="0"
              step="0.25"
              value={overtime}
              onChange={(event) =>
                setOvertime(
                  event.target.value,
                )
              }
              placeholder="0"
            />

            <p className="text-xs text-muted-foreground">
              Enter overtime in hours.
            </p>
          </div>

          <div className="space-y-2">
            <Label>
              Working Hours
            </Label>

            <div className="flex h-10 items-center rounded-md border bg-muted/30 px-3 text-sm">
              {calculateWorkingHours()}
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Notes</Label>

            <Input
              value={notes}
              onChange={(event) =>
                setNotes(
                  event.target.value,
                )
              }
              placeholder="Optional attendance note"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              onOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={
              !employeeId.trim() ||
              !employeeName.trim() ||
              !date
            }
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Save Attendance"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}