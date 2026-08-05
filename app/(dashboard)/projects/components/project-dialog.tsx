"use client";

import { useState } from "react";

import { FolderPlus } from "lucide-react";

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

export function ProjectDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <FolderPlus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        }
      />

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Create Project
          </DialogTitle>

          <DialogDescription>
            Create a new project.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">

          <div className="space-y-2">
            <Label>Project Name</Label>

            <Input placeholder="HRMS Admin Portal" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="space-y-2">
              <Label>Client</Label>

              <Input placeholder="Internal" />
            </div>

            <div className="space-y-2">
              <Label>Project Manager</Label>

              <Input placeholder="Rahul Verma" />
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
              <Label>Deadline</Label>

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
            Create Project
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}