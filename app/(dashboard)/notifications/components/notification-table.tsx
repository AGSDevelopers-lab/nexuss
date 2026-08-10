"use client";
import React from "react";
import {
  Bell,
  Check,
  Eye,
  MoreHorizontal,
  Trash2,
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

import type { Notification } from "../types/notification";

import { NotificationStatusBadge } from "./notification-status-badge";
import { NotificationDetailDialog } from "./notification-detail-dialog";

interface NotificationTableProps {
  notifications: Notification[];
  onToggleRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NotificationTable({
  notifications,
  onToggleRead,
  onDelete,
}: NotificationTableProps) {
  const [selectedNotification, setSelectedNotification] =
    React.useState<Notification | null>(null);

  const [detailsOpen, setDetailsOpen] =
    React.useState(false);

  const handleView = (notification: Notification) => {
    setSelectedNotification(notification);
    setDetailsOpen(true);
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>
              Notification History
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              {notifications.length} notification
              {notifications.length !== 1 ? "s" : ""}
            </p>
          </div>
        </CardHeader>

        <CardContent className="overflow-x-auto p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Notification</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-16 text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {notifications.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center"
                  >
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Bell className="h-8 w-8" />

                      <p className="font-medium text-foreground">
                        No notifications found
                      </p>

                      <p className="text-sm">
                        Try changing your filters or search term.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                notifications.map((notification) => (
                  <TableRow
                    key={notification.id}
                    className={
                      notification.status === "Unread"
                        ? "bg-muted/30"
                        : undefined
                    }
                  >
                    <TableCell className="min-w-70">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Bell className="h-4 w-4 text-primary" />
                        </div>

                        <div className="min-w-0">
                          <p
                            className={
                              notification.status ===
                              "Unread"
                                ? "font-semibold"
                                : "font-medium"
                            }
                          >
                            {notification.title}
                          </p>

                          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                            {notification.message}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <span className="text-sm">
                        {notification.category}
                      </span>
                    </TableCell>

                    <TableCell className="whitespace-nowrap text-sm">
                      {notification.createdAt}
                    </TableCell>

                    <TableCell>
                      <span className="text-sm font-medium">
                        {notification.priority}
                      </span>
                    </TableCell>

                    <TableCell>
                      <NotificationStatusBadge
                        status={notification.status}
                        priority={notification.priority}
                      />
                    </TableCell>

                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              handleView(notification)
                            }
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onToggleRead(notification.id)
                            }
                          >
                            <Check className="mr-2 h-4 w-4" />

                            {notification.status ===
                            "Unread"
                              ? "Mark as Read"
                              : "Mark as Unread"}
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() =>
                              onDelete(notification.id)
                            }
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <NotificationDetailDialog
        notification={selectedNotification}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onToggleRead={onToggleRead}
      />
    </>
  );
}