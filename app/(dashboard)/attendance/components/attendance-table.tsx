"use client";

import {
  CalendarDays,
  Clock3,
  MoreHorizontal,
  Pencil,
  Trash2,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { AttendanceRecord } from "../types/attendance";

import { AttendanceStatusBadge } from "./attendance-status-badge";

interface AttendanceTableProps {
  records: AttendanceRecord[];
  onView: (record: AttendanceRecord) => void;
  onEdit: (record: AttendanceRecord) => void;
  onDelete: (record: AttendanceRecord) => void;
  onCorrection: (record: AttendanceRecord) => void;
}

export function AttendanceTable({
  records,
  onView,
  onEdit,
  onDelete,
  onCorrection,
}: AttendanceTableProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle>Attendance Records</CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Detailed employee attendance and working-hour records.
            </p>
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {records.length}{" "}
            {records.length === 1 ? "record" : "records"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        {records.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-medium">
              No attendance records found
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Shift</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Hours</TableHead>
                <TableHead>Overtime</TableHead>
                <TableHead>Status</TableHead>

                <TableHead className="text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {records.map((record) => (
                <TableRow key={record.id}>
                  {/* Employee */}
                  <TableCell>
                    <button
                      type="button"
                      onClick={() => onView(record)}
                      className="text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <UserRound className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="font-medium transition-colors hover:text-primary">
                            {record.employeeName}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {record.employeeId} ·{" "}
                            {record.department}
                          </p>
                        </div>
                      </div>
                    </button>
                  </TableCell>

                  {/* Shift */}
                  <TableCell>
                    <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium">
                      {record.shift}
                    </span>
                  </TableCell>

                  {/* Date */}
                  <TableCell>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <CalendarDays className="h-4 w-4 text-muted-foreground" />

                      {record.date}
                    </div>
                  </TableCell>

                  {/* Check In */}
                  <TableCell>
                    <span
                      className={
                        record.checkIn === "--"
                          ? "text-muted-foreground"
                          : ""
                      }
                    >
                      {record.checkIn}
                    </span>
                  </TableCell>

                  {/* Check Out */}
                  <TableCell>
                    <span
                      className={
                        record.checkOut === "--"
                          ? "text-muted-foreground"
                          : ""
                      }
                    >
                      {record.checkOut}
                    </span>
                  </TableCell>

                  {/* Working Hours */}
                  <TableCell>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Clock3 className="h-4 w-4 text-muted-foreground" />

                      <span
                        className={
                          record.workingHours === "--"
                            ? "text-muted-foreground"
                            : ""
                        }
                      >
                        {record.workingHours}
                      </span>
                    </div>
                  </TableCell>

                  {/* Overtime */}
                  <TableCell>
                    <span
                      className={
                        record.overtimeHours !== "00h 00m" &&
                        record.overtimeHours !== "--"
                          ? "font-medium text-primary"
                          : "text-muted-foreground"
                      }
                    >
                      {record.overtimeHours}
                    </span>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <AttendanceStatusBadge
                      status={record.status}
                    />
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={`Actions for ${record.employeeName}`}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        }
                      />

                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => onView(record)}
                        >
                          View Details
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() => onEdit(record)}
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit Attendance
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() =>
                            onCorrection(record)
                          }
                        >
                          Request Correction
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => onDelete(record)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}