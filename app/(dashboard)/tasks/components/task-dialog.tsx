"use client";

import { useState } from "react";

import { Plus } from "lucide-react";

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

export function TaskDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Task
          </Button>
        }
      />

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Create Task
          </DialogTitle>

          <DialogDescription>
            Assign a new task.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">

          <div className="space-y-2">
            <Label>Task Name</Label>

            <Input placeholder="Employee Onboarding" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="space-y-2">
              <Label>Assignee</Label>

              <Input placeholder="Arjun Mehta" />
            </div>

            <div className="space-y-2">
              <Label>Project</Label>

              <Input placeholder="HRMS" />
            </div>

            <div className="space-y-2">
              <Label>Priority</Label>

              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="high">
                    High
                  </SelectItem>

                  <SelectItem value="medium">
                    Medium
                  </SelectItem>

                  <SelectItem value="low">
                    Low
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Due Date</Label>

              <Input type="date" />
            </div>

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
            Create Task
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}