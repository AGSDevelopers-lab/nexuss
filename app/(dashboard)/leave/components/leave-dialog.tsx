"use client";

import { useEffect, useState } from "react";

import {
  CalendarPlus,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
  LeaveDuration,
  LeaveRequest,
  LeaveType,
} from "../types/leave";

interface LeaveDialogProps {
  leave?: LeaveRequest | null;

  open: boolean;

  onOpenChange: (open: boolean) => void;

  onSave: (leave: LeaveRequest) => void;
}

export function LeaveDialog({
  leave,
  open,
  onOpenChange,
  onSave,
}: LeaveDialogProps) {
  const [employeeId, setEmployeeId] =
    useState("");

  const [employeeName, setEmployeeName] =
    useState("");

  const [department, setDepartment] =
    useState("Engineering");

  const [leaveType, setLeaveType] =
    useState<LeaveType>("Casual");

  const [duration, setDuration] =
    useState<LeaveDuration>("Full Day");

  const [fromDate, setFromDate] =
    useState("");

  const [toDate, setToDate] =
    useState("");

  const [reason, setReason] =
    useState("");

  useEffect(() => {
    if (leave) {
      setEmployeeId(
        leave.employeeId,
      );

      setEmployeeName(
        leave.employeeName,
      );

      setDepartment(
        leave.department,
      );

      setLeaveType(
        leave.leaveType,
      );

      setDuration(
        leave.duration,
      );

      setFromDate(
        leave.fromDate,
      );

      setToDate(
        leave.toDate,
      );

      setReason(
        leave.reason,
      );
    } else {
      setEmployeeId("");
      setEmployeeName("");
      setDepartment("Engineering");
      setLeaveType("Casual");
      setDuration("Full Day");
      setFromDate("");
      setToDate("");
      setReason("");
    }
  }, [leave, open]);

  const calculateDays = () => {
    if (!fromDate || !toDate) {
      return 0;
    }

    const start = new Date(
      `${fromDate}T00:00:00`,
    );

    const end = new Date(
      `${toDate}T00:00:00`,
    );

    const difference =
      end.getTime() -
      start.getTime();

    const days =
      Math.floor(
        difference /
          (1000 * 60 * 60 * 24),
      ) + 1;

    if (days <= 0) {
      return 0;
    }

    return duration === "Half Day"
      ? 0.5
      : days;
  };

  const handleSave = () => {
    if (
      !employeeId ||
      !employeeName ||
      !fromDate ||
      !toDate ||
      !reason
    ) {
      return;
    }

    const existingId =
      leave?.id ??
      `leave-${Date.now()}`;

    const newLeave: LeaveRequest = {
      id: existingId,
      employeeId,
      employeeName,
      department,
      leaveType,
      duration,
      fromDate,
      toDate,
      totalDays: calculateDays(),
      reason,
      status:
        leave?.status ?? "Pending",
      appliedOn:
        leave?.appliedOn ??
        new Date()
          .toISOString()
          .split("T")[0],
      approvedBy:
        leave?.approvedBy,
    };

    onSave(newLeave);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      {!leave && (
        <DialogTrigger
          render={
            <Button>
              <CalendarPlus className="mr-2 h-4 w-4" />

              New Leave Request
            </Button>
          }
        />
      )}

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {leave
              ? "Edit Leave Request"
              : "Create Leave Request"}
          </DialogTitle>

          <DialogDescription>
            {leave
              ? "Update the employee leave request details."
              : "Submit a leave request for an employee."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-5 py-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>
              Employee ID
            </Label>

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
            <Label>
              Employee Name
            </Label>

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
            <Label>
              Department
            </Label>

            <Select
              value={department}
              onValueChange={(value) =>
                setDepartment(
                  value ?? "Engineering",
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

                <SelectItem value="Human Resources">
                  Human Resources
                </SelectItem>

                <SelectItem value="Finance">
                  Finance
                </SelectItem>

                <SelectItem value="Sales">
                  Sales
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>
              Leave Type
            </Label>

            <Select
              value={leaveType}
              onValueChange={(value) =>
                setLeaveType(
                  value as LeaveType,
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Casual">
                  Casual
                </SelectItem>

                <SelectItem value="Sick">
                  Sick
                </SelectItem>

                <SelectItem value="Earned">
                  Earned
                </SelectItem>

                <SelectItem value="Maternity">
                  Maternity
                </SelectItem>

                <SelectItem value="Paternity">
                  Paternity
                </SelectItem>

                <SelectItem value="Comp-Off">
                  Comp-Off
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>
              Duration
            </Label>

            <Select
              value={duration}
              onValueChange={(value) =>
                setDuration(
                  value as LeaveDuration,
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Full Day">
                  Full Day
                </SelectItem>

                <SelectItem value="Half Day">
                  Half Day
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>
              From Date
            </Label>

            <Input
              type="date"
              value={fromDate}
              onChange={(event) =>
                setFromDate(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label>
              To Date
            </Label>

            <Input
              type="date"
              value={toDate}
              onChange={(event) =>
                setToDate(
                  event.target.value,
                )
              }
            />
          </div>

          <div className="rounded-lg border bg-muted/30 p-3 md:col-span-2">
            <p className="text-xs text-muted-foreground">
              Calculated leave duration
            </p>

            <p className="mt-1 text-lg font-semibold">
              {calculateDays()}{" "}
              {calculateDays() === 1
                ? "day"
                : "days"}
            </p>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>
              Reason
            </Label>

            <Input
              value={reason}
              onChange={(event) =>
                setReason(
                  event.target.value,
                )
              }
              placeholder="Reason for leave"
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
            onClick={handleSave}
          >
            {leave
              ? "Save Changes"
              : "Submit Request"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}