"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  ShieldPlus,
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
  PermissionsMatrix,
} from "./permissions-matrix";

import {
  permissionGroups,
} from "../constants/permissions";

import type {
  Role,
  RoleStatus,
} from "../types/role";

interface RoleDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  role?: Role | null;

  onSave: (
    role: Role,
  ) => void;
}

function createEmptyPermissions() {
  return permissionGroups.reduce(
    (result, group) => {
      result[group.title] = [];

      return result;
    },
    {} as Record<string, string[]>,
  );
}

function clonePermissions(
  source: Record<
    string,
    string[]
  >,
) {
  return Object.fromEntries(
    Object.entries(source).map(
      ([module, actions]) => [
        module,
        [...actions],
      ],
    ),
  );
}

function createEmployeePreset() {
  return {
    Dashboard: ["View"],
    Employees: ["View"],
    Projects: ["View"],
    Tasks: [
      "View",
      "Edit",
    ],
    Attendance: ["View"],
    Leave: ["View"],
    Notifications: ["View"],
  };
}

function createManagerPreset() {
  return {
    Dashboard: ["View"],
    Employees: [
      "View",
      "Create",
      "Edit",
    ],
    Departments: [
      "View",
      "Edit",
    ],
    Projects: [
      "View",
      "Edit",
      "Assign",
    ],
    Tasks: [
      "View",
      "Create",
      "Edit",
      "Assign",
    ],
    Attendance: [
      "View",
      "Approve",
    ],
    Leave: [
      "View",
      "Approve",
      "Reject",
    ],
    Reports: [
      "View",
      "Export",
    ],
    Notifications: [
      "View",
    ],
  };
}

function createHrPreset() {
  return {
    Dashboard: ["View"],
    Employees: [
      "View",
      "Create",
      "Edit",
      "Export",
    ],
    Departments: [
      "View",
      "Edit",
    ],
    Attendance: [
      "View",
      "Approve",
      "Export",
    ],
    Leave: [
      "View",
      "Approve",
      "Reject",
      "Export",
    ],
    Reports: [
      "View",
      "Create",
      "Export",
    ],
    Notifications: [
      "View",
      "Create",
    ],
  };
}

export function RoleDialog({
  open,
  onOpenChange,
  role,
  onSave,
}: RoleDialogProps) {
  const isEditing =
    Boolean(role);

  const [name, setName] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [status, setStatus] =
    useState<RoleStatus>(
      "Active",
    );

  const [permissions, setPermissions] =
    useState<
      Record<
        string,
        string[]
      >
    >(createEmptyPermissions);

  useEffect(() => {
    if (role) {
      setName(role.name);

      setDescription(
        role.description,
      );

      setStatus(role.status);

      setPermissions(
        clonePermissions(
          role.permissions,
        ),
      );
    } else {
      setName("");
      setDescription("");
      setStatus("Active");
      setPermissions(
        createEmptyPermissions(),
      );
    }
  }, [role, open]);

  const handlePermissionChange = (
    module: string,
    permission: string,
    checked: boolean,
  ) => {
    setPermissions(
      (current) => {
        const currentPermissions =
          current[module] ?? [];

        if (checked) {
          if (
            currentPermissions.includes(
              permission,
            )
          ) {
            return current;
          }

          return {
            ...current,
            [module]: [
              ...currentPermissions,
              permission,
            ],
          };
        }

        return {
          ...current,
          [module]:
            currentPermissions.filter(
              (item) =>
                item !== permission,
            ),
        };
      },
    );
  };

  const applyPreset = (
    preset: Record<
      string,
      string[]
    >,
  ) => {
    setPermissions(
      clonePermissions(preset),
    );
  };

  const handleSave = () => {
    if (!name.trim()) {
      return;
    }

    const updatedRole: Role = {
      id:
        role?.id ??
        `role-${Date.now()}`,

      name: name.trim(),

      description:
        description.trim() ||
        "Custom organization role.",

      type:
        role?.type ??
        "Custom",

      users:
        role?.users ?? 0,

      status,

      permissions:
        clonePermissions(
          permissions,
        ),
    };

    onSave(updatedRole);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-6xl">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShieldPlus className="h-5 w-5" />
            </div>

            <div>
              <DialogTitle className="text-xl">
                {isEditing
                  ? "Edit Role"
                  : "Create Role"}
              </DialogTitle>

              <DialogDescription className="mt-1">
                Define role information and control exactly what users can access.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <section className="rounded-xl border bg-muted/20 p-4">
            <div className="grid gap-5 lg:grid-cols-[1fr_2fr_180px]">
              <div className="space-y-2">
                <Label>
                  Role Name
                </Label>

                <Input
                  value={name}
                  onChange={(event) =>
                    setName(
                      event.target.value,
                    )
                  }
                  placeholder="HR Manager"
                />
              </div>

              <div className="space-y-2">
                <Label>
                  Description
                </Label>

                <Input
                  value={description}
                  onChange={(event) =>
                    setDescription(
                      event.target.value,
                    )
                  }
                  placeholder="Responsible for employee management."
                />
              </div>

              <div className="space-y-2">
                <Label>Status</Label>

                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(
                      event.target
                        .value as RoleStatus,
                    )
                  }
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>
                </select>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Permission Preset
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Start with a common access profile, then customize it below.
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <Button
                type="button"
                variant="outline"
                className="h-auto justify-start p-3 text-left"
                onClick={() =>
                  applyPreset(
                    createEmployeePreset(),
                  )
                }
              >
                <div>
                  <p className="font-medium">
                    Employee
                  </p>

                  <p className="mt-1 text-xs font-normal text-muted-foreground">
                    Basic self-service access
                  </p>
                </div>
              </Button>

              <Button
                type="button"
                variant="outline"
                className="h-auto justify-start p-3 text-left"
                onClick={() =>
                  applyPreset(
                    createManagerPreset(),
                  )
                }
              >
                <div>
                  <p className="font-medium">
                    Manager
                  </p>

                  <p className="mt-1 text-xs font-normal text-muted-foreground">
                    Team and operational access
                  </p>
                </div>
              </Button>

              <Button
                type="button"
                variant="outline"
                className="h-auto justify-start p-3 text-left"
                onClick={() =>
                  applyPreset(
                    createHrPreset(),
                  )
                }
              >
                <div>
                  <p className="font-medium">
                    HR Manager
                  </p>

                  <p className="mt-1 text-xs font-normal text-muted-foreground">
                    HR and workforce operations
                  </p>
                </div>
              </Button>
            </div>
          </section>

          <PermissionsMatrix
            permissions={
              permissions
            }
            onChange={
              handlePermissionChange
            }
          />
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
            disabled={!name.trim()}
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Create Role"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}