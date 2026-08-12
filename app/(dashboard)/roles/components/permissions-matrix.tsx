"use client";

import { Check, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

import { permissionGroups } from "../constants/permissions";

interface PermissionsMatrixProps {
  permissions: Record<string, string[]>;

  onChange: (
    module: string,
    permission: string,
    checked: boolean,
  ) => void;
}

export function PermissionsMatrix({
  permissions,
  onChange,
}: PermissionsMatrixProps) {
  const getSelectedCount = (
    module: string,
  ) => {
    return (
      permissions[module]?.length ?? 0
    );
  };

  const getModulePermissions = (
    module: string,
  ) => {
    return (
      permissionGroups.find(
        (group) =>
          group.title === module,
      )?.permissions ?? []
    );
  };

  const isChecked = (
    module: string,
    permission: string,
  ) => {
    return (
      permissions[module]?.includes(
        permission,
      ) ?? false
    );
  };

  const toggleModule = (
    module: string,
  ) => {
    const availablePermissions =
      getModulePermissions(module);

    const selected =
      permissions[module] ?? [];

    const allSelected =
      availablePermissions.every(
        (permission) =>
          selected.includes(permission),
      );

    availablePermissions.forEach(
      (permission) => {
        onChange(
          module,
          permission,
          !allSelected,
        );
      },
    );
  };

  const totalSelected =
    Object.values(
      permissions,
    ).reduce(
      (total, actions) =>
        total + actions.length,
      0,
    );

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>
              Permission Matrix
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Configure module-level and action-level access for this role.
            </p>
          </div>

          <div className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {totalSelected} permissions selected
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          {permissionGroups.map(
            (group) => {
              const selectedCount =
                getSelectedCount(
                  group.title,
                );

              const allSelected =
                selectedCount ===
                  group.permissions.length &&
                group.permissions.length >
                  0;

              return (
                <div
                  key={group.title}
                  className="rounded-xl border bg-background p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold">
                        {group.title}
                      </p>

                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {selectedCount} of{" "}
                        {
                          group
                            .permissions
                            .length
                        }{" "}
                        selected
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1.5 text-xs"
                      onClick={() =>
                        toggleModule(
                          group.title,
                        )
                      }
                    >
                      {allSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Clear
                        </>
                      ) : (
                        <>
                          Select all
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {group.permissions.map(
                      (permission) => (
                        <label
                          key={`${group.title}-${permission}`}
                          className="flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors hover:bg-muted/50"
                        >
                          <Checkbox
                            checked={isChecked(
                              group.title,
                              permission,
                            )}
                            onCheckedChange={(
                              checked,
                            ) =>
                              onChange(
                                group.title,
                                permission,
                                checked === true,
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
                </div>
              );
            },
          )}
        </div>
      </CardContent>
    </Card>
  );
}