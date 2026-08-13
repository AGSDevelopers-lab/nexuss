"use client";

import {
  Check,
  Shield,
  Users,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import type { Role } from "../types/role";

interface RoleDetailsSheetProps {
  role: Role | null;

  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;
}

export function RoleDetailsSheet({
  role,
  open,
  onOpenChange,
}: RoleDetailsSheetProps) {
  if (!role) {
    return null;
  }

  const permissionEntries =
    Object.entries(
      role.permissions,
    );

  const enabledModules =
    permissionEntries.filter(
      ([, permission]) =>
        permission.access,
    ).length;

  const permissionCount =
    permissionEntries.reduce(
      (total, [, permission]) =>
        total +
        permission.actions.length,
      0,
    );

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent className="overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Shield className="h-7 w-7" />
            </div>

            <div className="min-w-0">
              <SheetTitle className="text-xl">
                {role.name}
              </SheetTitle>

              <SheetDescription>
                {role.description}
              </SheetDescription>

              <div className="mt-2 flex flex-wrap gap-2">
                <Badge
                  variant={
                    role.type ===
                    "System"
                      ? "secondary"
                      : "default"
                  }
                >
                  {role.type}
                </Badge>

                <Badge
                  variant={
                    role.status ===
                    "Active"
                      ? "default"
                      : "secondary"
                  }
                >
                  {role.status}
                </Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-6 px-4 pb-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-4 w-4" />
                Users
              </div>

              <p className="mt-2 text-xl font-bold">
                {role.users}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-4 w-4" />
                Modules
              </div>

              <p className="mt-2 text-xl font-bold">
                {enabledModules}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Check className="h-4 w-4" />
                Actions
              </div>

              <p className="mt-2 text-xl font-bold">
                {permissionCount}
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Permission Summary
              </h3>

              <p className="text-sm text-muted-foreground">
                Module access and action-level permissions configured for this role.
              </p>
            </div>

            <div className="space-y-3">
              {permissionEntries.map(
                ([module, permission]) => (
                  <div
                    key={module}
                    className="rounded-lg border p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium">
                          {module}
                        </p>

                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Module access
                        </p>
                      </div>

                      <Badge
                        variant={
                          permission.access
                            ? "default"
                            : "secondary"
                        }
                      >
                        {permission.access
                          ? "Enabled"
                          : "Disabled"}
                      </Badge>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {permission.actions.length ===
                      0 ? (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <X className="h-3.5 w-3.5" />
                          No actions assigned
                        </span>
                      ) : (
                        permission.actions.map(
                          (action) => (
                            <Badge
                              key={action}
                              variant="secondary"
                            >
                              <Check className="mr-1 h-3 w-3" />
                              {action}
                            </Badge>
                          ),
                        )
                      )}
                    </div>
                  </div>
                ),
              )}
            </div>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}