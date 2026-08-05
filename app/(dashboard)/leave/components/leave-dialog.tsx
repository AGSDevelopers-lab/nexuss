"use client";

import { useState } from "react";

import { CalendarPlus } from "lucide-react";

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

export function LeaveDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <CalendarPlus className="mr-2 h-4 w-4" />
            New Leave Request
          </Button>
        }
      />

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Create Leave Request
          </DialogTitle>

          <DialogDescription>
            Submit a leave request for an employee.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4 md:grid-cols-2">

          <div className="space-y-2">
            <Label>Employee ID</Label>

            <Input placeholder="EMP-1001" />
          </div>

          <div className="space-y-2">
            <Label>Leave Type</Label>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Leave Type" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="casual">
                  Casual
                </SelectItem>

                <SelectItem value="sick">
                  Sick
                </SelectItem>

                <SelectItem value="earned">
                  Earned
                </SelectItem>

                <SelectItem value="maternity">
                  Maternity
                </SelectItem>

                <SelectItem value="paternity">
                  Paternity
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>From Date</Label>

            <Input type="date" />
          </div>

          <div className="space-y-2">
            <Label>To Date</Label>

            <Input type="date" />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Reason</Label>

            <Input placeholder="Reason for leave" />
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
            Submit Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}