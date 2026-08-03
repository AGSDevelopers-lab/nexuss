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

export function DesignationDialog() {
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
            New Designation
          </Button>
        }
      />

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Create Designation
          </DialogTitle>

          <DialogDescription>
            Add a new designation for your organization.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label>Designation</Label>
            <Input placeholder="Software Engineer" />
          </div>

          <div className="space-y-2">
            <Label>Department</Label>
            <Input placeholder="Engineering" />
          </div>

          <div className="space-y-2">
            <Label>Level</Label>
            <Input placeholder="L1" />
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
            Create Designation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}