"use client";

import {
  Shield,
  Users,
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
    ).filter(
      ([, actions]) =>
        actions.length > 0,
    );

  const permissionCount =
    permissionEntries.reduce(
      (total, [, actions]) =>
        total + actions.length,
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
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-4 w-4" />
                Assigned Users
              </div>

              <p className="mt-2 text-xl font-bold">
                {role.users}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-4 w-4" />
                Permissions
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
                Access configured for this role.
              </p>
            </div>

            {permissionEntries.length ===
            0 ? (
              <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                No permissions assigned.
              </div>
            ) : (
              <div className="space-y-3">
                {permissionEntries.map(
                  ([module, actions]) => (
                    <div
                      key={module}
                      className="rounded-lg border p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-medium">
                          {module}
                        </p>

                        <span className="text-xs text-muted-foreground">
                          {
                            actions.length
                          }{" "}
                          actions
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {actions.map(
                          (action) => (
                            <Badge
                              key={action}
                              variant="secondary"
                            >
                              {action}
                            </Badge>
                          ),
                        )}
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}