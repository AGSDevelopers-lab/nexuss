"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  BriefcaseBusiness,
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
  Designation,
  DesignationStatus,
} from "../types/designation";

interface DesignationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  designation?: Designation | null;
  onSave: (designation: Designation) => void;
}

export function DesignationDialog({
  open,
  onOpenChange,
  designation,
  onSave,
}: DesignationDialogProps) {
  const isEditing = Boolean(
    designation,
  );

  const [title, setTitle] =
    useState("");

  const [department, setDepartment] =
    useState("Engineering");

  const [level, setLevel] =
    useState("L1");

  const [status, setStatus] =
    useState<DesignationStatus>(
      "Active",
    );

  useEffect(() => {
    if (designation) {
      setTitle(
        designation.title,
      );

      setDepartment(
        designation.department,
      );

      setLevel(
        designation.level,
      );

      setStatus(
        designation.status,
      );
    } else {
      setTitle("");
      setDepartment("Engineering");
      setLevel("L1");
      setStatus("Active");
    }
  }, [designation, open]);

  const handleSave = () => {
    if (!title.trim()) {
      return;
    }

    const updatedDesignation: Designation =
      {
        id:
          designation?.id ??
          `designation-${Date.now()}`,

        title: title.trim(),

        department,

        level,

        status,

        employees:
          designation?.employees ?? 0,
      };

    onSave(updatedDesignation);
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
              <BriefcaseBusiness className="h-4 w-4" />
            </div>

            <div>
              <DialogTitle>
                {isEditing
                  ? "Edit Designation"
                  : "Create Designation"}
              </DialogTitle>

              <DialogDescription>
                {isEditing
                  ? "Update the designation details."
                  : "Add a new designation for your organization."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label>
              Designation
            </Label>

            <Input
              value={title}
              onChange={(event) =>
                setTitle(
                  event.target.value,
                )
              }
              placeholder="Software Engineer"
            />
          </div>

          <div className="space-y-2">
            <Label>
              Department
            </Label>

            <Select
              value={department}
              onValueChange={(value) =>
                setDepartment(
                  value ??
                    "Engineering",
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Engineering">
                  Engineering
                </SelectItem>

                <SelectItem value="Human Resources">
                  Human Resources
                </SelectItem>

                <SelectItem value="Finance">
                  Finance
                </SelectItem>

                <SelectItem value="Sales">
                  Sales
                </SelectItem>

                <SelectItem value="Marketing">
                  Marketing
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>
                Level / Grade
              </Label>

              <Input
                value={level}
                onChange={(event) =>
                  setLevel(
                    event.target.value,
                  )
                }
                placeholder="L1"
              />
            </div>

            <div className="space-y-2">
              <Label>Status</Label>

              <Select
                value={status}
                onValueChange={(value) =>
                  setStatus(
                    value as DesignationStatus,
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
            disabled={!title.trim()}
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Create Designation"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}