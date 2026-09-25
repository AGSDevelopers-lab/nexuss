"use client";

import {
  Clock3,
  Edit3,
  MoreHorizontal,
  Plus,
  Users,
} from "lucide-react";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type {
  AttendanceShift,
  ShiftStatus,
} from "../types/attendance";

interface AttendanceShiftManagementProps {
  shifts: AttendanceShift[];
  onSave: (shift: AttendanceShift) => void;
  onToggleStatus: (shift: AttendanceShift) => void;
  onAdd: () => void;
}

interface ShiftDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shift: AttendanceShift | null;
  onSave: (shift: AttendanceShift) => void;
}

function ShiftDialog({
  open,
  onOpenChange,
  shift,
  onSave,
}: ShiftDialogProps) {
  const isEditing = Boolean(shift);

  const [name, setName] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("18:00");
  const [breakDuration, setBreakDuration] = useState("60");
  const [gracePeriod, setGracePeriod] = useState("10");
  const [workingHours, setWorkingHours] = useState("8");
  const [status, setStatus] =
    useState<ShiftStatus>("Active");

  useState(() => {
    if (shift) {
      setName(shift.name);
      setStartTime(shift.startTime);
      setEndTime(shift.endTime);
      setBreakDuration(
        String(shift.breakDuration),
      );
      setGracePeriod(
        String(shift.gracePeriod),
      );
      setWorkingHours(
        String(shift.workingHours),
      );
      setStatus(shift.status);
    } else {
      setName("");
      setStartTime("09:00");
      setEndTime("18:00");
      setBreakDuration("60");
      setGracePeriod("10");
      setWorkingHours("8");
      setStatus("Active");
    }

    return undefined;
  });

  const resetFromShift = () => {
    if (shift) {
      setName(shift.name);
      setStartTime(shift.startTime);
      setEndTime(shift.endTime);
      setBreakDuration(
        String(shift.breakDuration),
      );
      setGracePeriod(
        String(shift.gracePeriod),
      );
      setWorkingHours(
        String(shift.workingHours),
      );
      setStatus(shift.status);
      return;
    }

    setName("");
    setStartTime("09:00");
    setEndTime("18:00");
    setBreakDuration("60");
    setGracePeriod("10");
    setWorkingHours("8");
    setStatus("Active");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      resetFromShift();
    }

    onOpenChange(nextOpen);
  };

  const handleSave = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    const nextShift: AttendanceShift = {
      id:
        shift?.id ??
        `shift-${Date.now()}`,
      name: trimmedName,
      startTime,
      endTime,
      breakDuration:
        Number(breakDuration) || 0,
      gracePeriod:
        Number(gracePeriod) || 0,
      workingHours:
        Number(workingHours) || 0,
      assignedEmployees:
        shift?.assignedEmployees ?? 0,
      status,
    };

    onSave(nextShift);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? "Edit Shift"
              : "Create Shift"}
          </DialogTitle>

          <DialogDescription>
            Configure shift timings, break duration,
            grace period and working hours.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-5 py-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label>Shift Name</Label>

            <Input
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="General"
            />
          </div>

          <div className="space-y-2">
            <Label>Start Time</Label>

            <Input
              type="time"
              value={startTime}
              onChange={(event) =>
                setStartTime(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>End Time</Label>

            <Input
              type="time"
              value={endTime}
              onChange={(event) =>
                setEndTime(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>
              Break Duration (minutes)
            </Label>

            <Input
              type="number"
              min="0"
              step="5"
              value={breakDuration}
              onChange={(event) =>
                setBreakDuration(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>
              Grace Period (minutes)
            </Label>

            <Input
              type="number"
              min="0"
              step="1"
              value={gracePeriod}
              onChange={(event) =>
                setGracePeriod(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>
              Working Hours
            </Label>

            <Input
              type="number"
              min="0"
              step="0.5"
              value={workingHours}
              onChange={(event) =>
                setWorkingHours(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Status</Label>

            <select
              value={status}
              onChange={(event) =>
                setStatus(
                  event.target.value as ShiftStatus,
                )
              }
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            >
              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>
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
            disabled={!name.trim()}
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Create Shift"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AttendanceShiftManagement({
  shifts,
  onSave,
  onToggleStatus,
  onAdd,
}: AttendanceShiftManagementProps) {
  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [editingShift, setEditingShift] =
    useState<AttendanceShift | null>(null);

  const activeShifts = useMemo(
    () =>
      shifts.filter(
        (shift) =>
          shift.status === "Active",
      ).length,
    [shifts],
  );

  const totalAssignedEmployees =
    shifts.reduce(
      (total, shift) =>
        total + shift.assignedEmployees,
      0,
    );

  const handleAdd = () => {
    setEditingShift(null);
    setDialogOpen(true);
    onAdd();
  };

  const handleEdit = (
    shift: AttendanceShift,
  ) => {
    setEditingShift(shift);
    setDialogOpen(true);
  };

  const handleSave = (
    shift: AttendanceShift,
  ) => {
    onSave(shift);
    setDialogOpen(false);
    setEditingShift(null);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>
                Shift Management
              </CardTitle>

              <p className="mt-1 text-sm text-muted-foreground">
                Configure working shifts and attendance timing rules.
              </p>
            </div>

            <Button
              type="button"
              onClick={handleAdd}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Shift
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">
                Total Shifts
              </p>

              <p className="mt-1 text-2xl font-bold">
                {shifts.length}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">
                Active Shifts
              </p>

              <p className="mt-1 text-2xl font-bold">
                {activeShifts}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">
                Assigned Employees
              </p>

              <p className="mt-1 text-2xl font-bold">
                {totalAssignedEmployees}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">
                Average Workday
              </p>

              <p className="mt-1 text-2xl font-bold">
                8h
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-212.5 text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="px-3 py-3 font-medium">
                    Shift
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Timing
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Break
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Grace
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Hours
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Employees
                  </th>

                  <th className="px-3 py-3 font-medium">
                    Status
                  </th>

                  <th className="px-3 py-3 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {shifts.map((shift) => (
                  <tr
                    key={shift.id}
                    className="border-b last:border-0"
                  >
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Clock3 className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="font-medium">
                            {shift.name}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {shift.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 py-4">
                      {shift.startTime} –{" "}
                      {shift.endTime}
                    </td>

                    <td className="px-3 py-4">
                      {shift.breakDuration} min
                    </td>

                    <td className="px-3 py-4">
                      {shift.gracePeriod} min
                    </td>

                    <td className="px-3 py-4 font-medium">
                      {shift.workingHours}h
                    </td>

                    <td className="px-3 py-4">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        {shift.assignedEmployees}
                      </div>
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={
                          shift.status === "Active"
                            ? "rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-600"
                            : "rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                        }
                      >
                        {shift.status}
                      </span>
                    </td>

                    <td className="px-3 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${shift.name}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              handleEdit(shift)
                            }
                          >
                            <Edit3 className="mr-2 h-4 w-4" />
                            Edit Shift
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onToggleStatus(shift)
                            }
                          >
                            {shift.status ===
                            "Active"
                              ? "Deactivate"
                              : "Activate"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <ShiftDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        shift={editingShift}
        onSave={handleSave}
      />
    </>
  );
}