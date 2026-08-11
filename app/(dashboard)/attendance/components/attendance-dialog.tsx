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

export function AttendanceDialog() {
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
            Mark Attendance
          </Button>
        }
      />

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Mark Attendance
          </DialogTitle>

          <DialogDescription>
            Record attendance, shift and working hours for an employee.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-5 py-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Employee ID</Label>

            <Input placeholder="EMP-1001" />
          </div>

          <div className="space-y-2">
            <Label>Date</Label>

            <Input type="date" />
          </div>

          <div className="space-y-2">
            <Label>Shift</Label>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Shift" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="general">
                  General
                </SelectItem>

                <SelectItem value="morning">
                  Morning
                </SelectItem>

                <SelectItem value="evening">
                  Evening
                </SelectItem>

                <SelectItem value="night">
                  Night
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="present">
                  Present
                </SelectItem>

                <SelectItem value="late">
                  Late
                </SelectItem>

                <SelectItem value="half-day">
                  Half Day
                </SelectItem>

                <SelectItem value="leave">
                  On Leave
                </SelectItem>

                <SelectItem value="absent">
                  Absent
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Check In</Label>

            <Input type="time" />
          </div>

          <div className="space-y-2">
            <Label>Check Out</Label>

            <Input type="time" />
          </div>

          <div className="space-y-2">
            <Label>Overtime</Label>

            <Input
              type="number"
              min="0"
              placeholder="0"
            />
          </div>

          <div className="space-y-2">
            <Label>Notes</Label>

            <Input placeholder="Optional attendance note" />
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
            Save Attendance
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}