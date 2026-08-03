"use client";

import { useState } from "react";
import { ShieldPlus } from "lucide-react";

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

import { PermissionsMatrix } from "./permissions-matrix";

export function RoleDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        render={
          <Button>
            <ShieldPlus className="mr-2 h-4 w-4" />
            New Role
          </Button>
        }
      />

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-5xl">
        <DialogHeader>
          <DialogTitle>
            Create Role
          </DialogTitle>

          <DialogDescription>
            Configure a role and assign permissions.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label>
              Role Name
            </Label>

            <Input placeholder="HR Manager" />
          </div>

          <div className="space-y-2">
            <Label>
              Description
            </Label>

            <Input placeholder="Responsible for employee management." />
          </div>

          <PermissionsMatrix />
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>

          <Button>
            Create Role
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}