"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  Building2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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

import type {
  Department,
  DepartmentStatus,
} from "../types/department";

interface DepartmentDialogProps {
  open: boolean;

  onOpenChange: (open: boolean) => void;

  department?: Department | null;

  onSave: (
    department: Department,
  ) => void;
}

export function DepartmentDialog({
  open,
  onOpenChange,
  department,
  onSave,
}: DepartmentDialogProps) {
  const isEditing =
    Boolean(department);

  const [name, setName] =
    useState("");

  const [code, setCode] =
    useState("");

  const [manager, setManager] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [status, setStatus] =
    useState<DepartmentStatus>(
      "Active",
    );

  useEffect(() => {
    if (department) {
      setName(
        department.name,
      );

      setCode(
        department.code,
      );

      setManager(
        department.manager,
      );

      setLocation(
        department.location,
      );

      setStatus(
        department.status,
      );
    } else {
      setName("");
      setCode("");
      setManager("");
      setLocation("");
      setStatus("Active");
    }
  }, [department, open]);

  const handleSave = () => {
    if (
      !name.trim() ||
      !code.trim() ||
      !manager.trim()
    ) {
      return;
    }

    const updatedDepartment: Department =
      {
        id:
          department?.id ??
          `department-${Date.now()}`,

        name: name.trim(),

        code: code.trim().toUpperCase(),

        manager: manager.trim(),

        location:
          location.trim() ||
          "Not specified",

        status,

        employees:
          department?.employees ?? 0,

        assignedProjects:
          department?.assignedProjects ??
          0,

        budget:
          department?.budget ?? 0,

        spent:
          department?.spent ?? 0,

        performance:
          department?.performance ??
          0,
      };

    onSave(updatedDepartment);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Building2 className="h-4 w-4" />
            </div>

            <div>
              <DialogTitle>
                {isEditing
                  ? "Edit Department"
                  : "Create Department"}
              </DialogTitle>

              <DialogDescription>
                {isEditing
                  ? "Update the department details."
                  : "Add a new department to your organization."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label>
              Department Name
            </Label>

            <Input
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value,
                )
              }
              placeholder="Engineering"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>
                Department Code
              </Label>

              <Input
                value={code}
                onChange={(event) =>
                  setCode(
                    event.target.value,
                  )
                }
                placeholder="ENG"
              />
            </div>

            <div className="space-y-2">
              <Label>
                Department Head
              </Label>

              <Input
                value={manager}
                onChange={(event) =>
                  setManager(
                    event.target.value,
                  )
                }
                placeholder="John Smith"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Location</Label>

              <Input
                value={location}
                onChange={(event) =>
                  setLocation(
                    event.target.value,
                  )
                }
                placeholder="Kolkata"
              />
            </div>

            <div className="space-y-2">
              <Label>Status</Label>

              <Select
                value={status}
                onValueChange={(value) =>
                  setStatus(
                    value as DepartmentStatus,
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Active">
                    Active
                  </SelectItem>

                  <SelectItem value="Inactive">
                    Inactive
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              onOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={
              !name.trim() ||
              !code.trim() ||
              !manager.trim()
            }
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Create Department"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}