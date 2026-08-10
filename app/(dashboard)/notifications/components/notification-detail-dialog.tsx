"use client";

import { useRouter } from "next/navigation";
import { Check, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";

import type { Notification } from "../types/notification";

interface NotificationDetailDialogProps {
  notification: Notification | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleRead: (id: string) => void;
}

const actionRoutes = {
  Attendance: "/attendance",
  Leave: "/leave",
  Project: "/projects",
  Task: "/tasks",
  Employee: "/employees",
  System: "/settings",
} as const;

const actionLabels = {
  Attendance: "View Attendance",
  Leave: "View Leave Request",
  Project: "View Project",
  Task: "View Task",
  Employee: "View Employee",
  System: "View System Settings",
} as const;

export function NotificationDetailDialog({
  notification,
  open,
  onOpenChange,
  onToggleRead,
}: NotificationDetailDialogProps) {
  const router = useRouter();

  if (!notification) {
    return null;
  }

  const route = actionRoutes[notification.category];
  const actionLabel = actionLabels[notification.category];

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {notification.title}
          </DialogTitle>

          <DialogDescription>
            Notification details and available actions.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="rounded-lg border bg-muted/30 p-4">
            <p className="text-sm leading-6">
              {notification.message}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">
                Category
              </p>
              <p className="mt-1 text-sm font-medium">
                {notification.category}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Date
              </p>
              <p className="mt-1 text-sm font-medium">
                {notification.createdAt}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Priority
              </p>
              <p className="mt-1 text-sm font-medium">
                {notification.priority}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Status
              </p>

              <div className="mt-1">
                <Badge
                  variant={
                    notification.status === "Unread"
                      ? "default"
                      : "secondary"
                  }
                >
                  {notification.status}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row">
          <Button
            variant="outline"
            onClick={() =>
              onToggleRead(notification.id)
            }
          >
            <Check className="mr-2 h-4 w-4" />

            {notification.status === "Unread"
              ? "Mark as Read"
              : "Mark as Unread"}
          </Button>

          <Button
            onClick={() => {
              onOpenChange(false);
              router.push(route);
            }}
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            {actionLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}