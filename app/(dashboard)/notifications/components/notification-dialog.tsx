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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <BellPlus className="mr-2 h-4 w-4"/>
            Create Notification
          </Button>
        }
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Notification</DialogTitle>

          <DialogDescription>
            Send a new notification.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">

          <div className="space-y-2">
            <Label>Title</Label>

            <Input placeholder="Notification title"/>
          </div>

          <div className="space-y-2">
            <Label>Message</Label>

            <Input placeholder="Notification message"/>
          </div>

        </div>

        <DialogFooter>

          <Button
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>

          <Button>
            Send Notification
          </Button>

        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}