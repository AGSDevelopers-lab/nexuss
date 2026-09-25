"use client";

import { useState } from "react";

import { BellPlus } from "lucide-react";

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

export function NotificationDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <BellPlus className="mr-2 h-4 w-4" />
            Create Notification
          </Button>
        }
      />

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Create Notification
          </DialogTitle>

          <DialogDescription>
            Create a system notification for your organization.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label htmlFor="notification-title">
              Title
            </Label>

            <Input
              id="notification-title"
              placeholder="Notification title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notification-message">
              Message
            </Label>

            <Input
              id="notification-message"
              placeholder="Notification message"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>

          <Button
            onClick={() => setOpen(false)}
          >
            Send Notification
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}