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

export function DepartmentDialog() {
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
            New Department
          </Button>
        }
      />

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Create Department
          </DialogTitle>

          <DialogDescription>
            Add a new department to your organization.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">

          <div className="space-y-2">
            <Label>Name</Label>

            <Input placeholder="Engineering" />
          </div>

          <div className="space-y-2">
            <Label>Department Code</Label>

            <Input placeholder="ENG" />
          </div>

          <div className="space-y-2">
            <Label>Department Head</Label>

            <Input placeholder="John Smith" />
          </div>

          <div className="space-y-2">
            <Label>Location</Label>

            <Input placeholder="Kolkata" />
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
            Create Department
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}