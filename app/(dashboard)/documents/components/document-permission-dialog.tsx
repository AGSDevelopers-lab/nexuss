"use client";

import {
  useEffect,
  useState,
} from "react";

import { Shield } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Checkbox,
} from "@/components/ui/checkbox";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Label,
} from "@/components/ui/label";

import {
  Badge,
} from "@/components/ui/badge";

import type {
  DocumentPermission,
  DocumentRecord,
} from "../types/document";

interface DocumentPermissionDialogProps {
  document: DocumentRecord | null;

  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  onSave: (
    documentId: string,
    permissions: DocumentRecord["permissions"],
  ) => void;
}

const availablePermissions:
  DocumentPermission[] = [
  "View",
  "Download",
  "Edit",
  "Delete",
  "Share",
];

const availableRoles = [
  "Super Admin",
  "Admin",
  "HR Manager",
  "Department Manager",
  "Project Manager",
  "Employee",
];

export function DocumentPermissionDialog({
  document,
  open,
  onOpenChange,
  onSave,
}: DocumentPermissionDialogProps) {
  const [
    selectedPermissions,
    setSelectedPermissions,
  ] = useState<
    DocumentPermission[]
  >([]);

  const [selectedRoles, setSelectedRoles] =
    useState<string[]>([]);

  const [selectedUsers, setSelectedUsers] =
    useState<string[]>([]);

  const [userInput, setUserInput] =
    useState("");

  useEffect(() => {
    if (!document || !open) {
      return;
    }

    setSelectedPermissions([
      ...document.permissions
        .permissions,
    ]);

    setSelectedRoles([
      ...document.permissions.roles,
    ]);

    setSelectedUsers([
      ...document.permissions.users,
    ]);
  }, [document, open]);

  if (!document) {
    return null;
  }

  const togglePermission = (
    permission: DocumentPermission,
  ) => {
    setSelectedPermissions(
      (current) =>
        current.includes(permission)
          ? current.filter(
              (item) =>
                item !== permission,
            )
          : [
              ...current,
              permission,
            ],
    );
  };

  const toggleRole = (
    role: string,
  ) => {
    setSelectedRoles(
      (current) =>
        current.includes(role)
          ? current.filter(
              (item) =>
                item !== role,
            )
          : [...current, role],
    );
  };

  const addUser = () => {
    const user =
      userInput.trim();

    if (
      !user ||
      selectedUsers.includes(user)
    ) {
      return;
    }

    setSelectedUsers(
      (current) => [
        ...current,
        user,
      ],
    );

    setUserInput("");
  };

  const removeUser = (
    user: string,
  ) => {
    setSelectedUsers(
      (current) =>
        current.filter(
          (item) =>
            item !== user,
        ),
    );
  };

  const handleSave = () => {
    onSave(document.id, {
      permissions:
        selectedPermissions,
      roles: selectedRoles,
      users: selectedUsers,
    });

    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Shield className="h-4 w-4" />
            </div>

            <div>
              <DialogTitle>
                Document Permissions
              </DialogTitle>

              <DialogDescription>
                Control who can access and manage {document.name}.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Actions
              </h3>

              <p className="text-sm text-muted-foreground">
                Choose what authorized users can do with this document.
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {availablePermissions.map(
                (permission) => (
                  <label
                    key={permission}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 hover:bg-muted/50"
                  >
                    <Checkbox
                      checked={selectedPermissions.includes(
                        permission,
                      )}
                      onCheckedChange={() =>
                        togglePermission(
                          permission,
                        )
                      }
                    />

                    <span className="text-sm font-medium">
                      {permission}
                    </span>
                  </label>
                ),
              )}
            </div>
          </section>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Role Access
              </h3>

              <p className="text-sm text-muted-foreground">
                Grant access to one or more organization roles.
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {availableRoles.map(
                (role) => (
                  <label
                    key={role}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 hover:bg-muted/50"
                  >
                    <Checkbox
                      checked={selectedRoles.includes(
                        role,
                      )}
                      onCheckedChange={() =>
                        toggleRole(role)
                      }
                    />

                    <span className="text-sm font-medium">
                      {role}
                    </span>
                  </label>
                ),
              )}
            </div>
          </section>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Direct User Access
              </h3>

              <p className="text-sm text-muted-foreground">
                Grant access to specific users in addition to role-based access.
              </p>
            </div>

            <div className="flex gap-2">
              <input
                value={userInput}
                onChange={(event) =>
                  setUserInput(
                    event.target.value,
                  )
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter"
                  ) {
                    event.preventDefault();
                    addUser();
                  }
                }}
                placeholder="Enter employee name or email"
                className="h-10 flex-1 rounded-md border border-input bg-background px-3 text-sm"
              />

              <Button
                type="button"
                variant="outline"
                onClick={addUser}
              >
                Add
              </Button>
            </div>

            {selectedUsers.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedUsers.map(
                  (user) => (
                    <Badge
                      key={user}
                      variant="secondary"
                      className="cursor-pointer"
                      onClick={() =>
                        removeUser(user)
                      }
                    >
                      {user} ×
                    </Badge>
                  ),
                )}
              </div>
            )}
          </section>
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
            onClick={handleSave}
          >
            Save Permissions
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}