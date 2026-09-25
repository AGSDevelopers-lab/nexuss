"use client";

import {
  Check,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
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

import type { LeaveRequest } from "../types/leave";

import { LeaveStatusBadge } from "./leave-status-badge";

interface LeaveTableProps {
  requests: LeaveRequest[];

  onView: (leave: LeaveRequest) => void;

  onEdit: (leave: LeaveRequest) => void;

  onApprove: (leave: LeaveRequest) => void;

  onReject: (leave: LeaveRequest) => void;

  onDelete: (leave: LeaveRequest) => void;
}

export function LeaveTable({
  requests,
  onView,
  onEdit,
  onApprove,
  onReject,
  onDelete,
}: LeaveTableProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>
              Leave Requests
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Review and manage employee leave requests.
            </p>
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {requests.length} requests
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>

              <TableHead>Leave Type</TableHead>

              <TableHead>Duration</TableHead>

              <TableHead>Dates</TableHead>

              <TableHead>Days</TableHead>

              <TableHead>Department</TableHead>

              <TableHead>Status</TableHead>

              <TableHead className="text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {requests.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="h-32 text-center text-muted-foreground"
                >
                  No leave requests found.
                </TableCell>
              </TableRow>
            ) : (
              requests.map((leave) => (
                <TableRow key={leave.id}>
                  <TableCell>
                    <button
                      type="button"
                      onClick={() =>
                        onView(leave)
                      }
                      className="text-left"
                    >
                      <p className="font-medium hover:text-primary">
                        {leave.employeeName}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {leave.employeeId}
                      </p>
                    </button>
                  </TableCell>

                  <TableCell>
                    {leave.leaveType}
                  </TableCell>

                  <TableCell>
                    {leave.duration}
                  </TableCell>

                  <TableCell>
                    <div>
                      <p className="text-sm">
                        {leave.fromDate}
                      </p>

                      {leave.fromDate !==
                        leave.toDate && (
                        <p className="text-xs text-muted-foreground">
                          to {leave.toDate}
                        </p>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="font-medium">
                    {leave.totalDays}
                  </TableCell>

                  <TableCell>
                    {leave.department}
                  </TableCell>

                  <TableCell>
                    <LeaveStatusBadge
                      status={leave.status}
                    />
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      {leave.status ===
                        "Pending" && (
                        <>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="text-green-600 hover:bg-green-500/10 hover:text-green-600"
                            onClick={() =>
                              onApprove(
                                leave,
                              )
                            }
                            title="Approve"
                          >
                            <Check className="h-4 w-4" />
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() =>
                              onReject(
                                leave,
                              )
                            }
                            title="Reject"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      )}

                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${leave.employeeName}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              onView(leave)
                            }
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onEdit(leave)
                            }
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Request
                          </DropdownMenuItem>

                          {leave.status ===
                            "Pending" && (
                            <>
                              <DropdownMenuItem
                                onClick={() =>
                                  onApprove(
                                    leave,
                                  )
                                }
                              >
                                <Check className="mr-2 h-4 w-4 text-green-600" />
                                Approve
                              </DropdownMenuItem>

                              <DropdownMenuItem
                                onClick={() =>
                                  onReject(
                                    leave,
                                  )
                                }
                              >
                                <X className="mr-2 h-4 w-4 text-destructive" />
                                Reject
                              </DropdownMenuItem>
                            </>
                          )}

                          <DropdownMenuItem
                            onClick={() =>
                              onDelete(leave)
                            }
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}