"use client";

import { useState } from "react";

import { FilePlus2 } from "lucide-react";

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

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ReportDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <FilePlus2 className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        }
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Generate Report
          </DialogTitle>

          <DialogDescription>
            Generate a new HR report.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">

          <div className="space-y-2">
            <Label>Report Type</Label>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Report" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="attendance">
                  Attendance
                </SelectItem>

                <SelectItem value="leave">
                  Leave
                </SelectItem>

                <SelectItem value="employee">
                  Employee
                </SelectItem>

                <SelectItem value="payroll">
                  Payroll
                </SelectItem>
              </SelectContent>
            </Select>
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
            Generate
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}