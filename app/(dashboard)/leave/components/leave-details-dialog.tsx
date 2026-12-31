"use client";

import {
  CalendarDays,
  Clock,
  FileText,
  UserRound,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { LeaveRequest } from "../types/leave";

import { LeaveStatusBadge } from "./leave-status-badge";

interface LeaveDetailsDialogProps {
  leave: LeaveRequest | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LeaveDetailsDialog({
  leave,
  open,
  onOpenChange,
}: LeaveDetailsDialogProps) {
  if (!leave) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <LeaveStatusBadge status={leave.status} />
              <span className="rounded-full border px-2.5 py-0.5 text-xs font-medium">
                {leave.leaveType}
              </span>
              <span className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
                {leave.duration}
              </span>
            </div>

            <DialogTitle>{leave.employeeName}</DialogTitle>

            <DialogDescription>
              {leave.employeeId} · {leave.department}
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-2 text-sm">
          <div className="grid grid-cols-2 gap-4 rounded-xl border p-4">
            <div className="flex items-start gap-2.5">
              <CalendarDays className="mt-0.5 h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">From Date</p>
                <p className="font-medium">{leave.fromDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CalendarDays className="mt-0.5 h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">To Date</p>
                <p className="font-medium">{leave.toDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Total Days</p>
                <p className="font-medium">
                  {leave.totalDays} {leave.totalDays === 1 ? "day" : "days"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <UserRound className="mt-0.5 h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Applied On</p>
                <p className="font-medium">{leave.appliedOn}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border p-4">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <FileText className="h-3.5 w-3.5" />
              Reason
            </div>
            <p className="text-sm">{leave.reason}</p>
          </div>

          {leave.approvedBy && (
            <p className="text-xs text-muted-foreground">
              Reviewed by <span className="font-medium text-foreground">{leave.approvedBy}</span>
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
