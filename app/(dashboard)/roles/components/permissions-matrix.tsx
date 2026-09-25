"use client";

import {
  Check,
  Minus,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Checkbox } from "@/components/ui/checkbox";

import { permissionGroups } from "../constants/permissions";

import type {
  RolePermissions,
} from "../types/role";

interface PermissionsMatrixProps {
  permissions: RolePermissions;

  onChange: (
    module: string,
    permission: string,
    checked: boolean,
  ) => void;

  onModuleAccessChange: (
    module: string,
    enabled: boolean,
  ) => void;
}

export function PermissionsMatrix({
  permissions,
  onChange,
  onModuleAccessChange,
}: PermissionsMatrixProps) {
  const getSelectedActions = (
    module: string,
  ) => {
    return permissions[module]?.actions ?? [];
  };

  const isModuleEnabled = (
    module: string,
  ) => {
    return permissions[module]?.access ?? false;
  };

  const isActionChecked = (
    module: string,
    action: string,
  ) => {
    return getSelectedActions(module).includes(
      action,
    );
  };

  const getSelectedCount = (
    module: string,
  ) => {
    return getSelectedActions(module).length;
  };

  const selectAllModule = (
    module: string,
  ) => {
    const group = permissionGroups.find(
      (item) => item.title === module,
    );

    if (!group) {
      return;
    }

    onModuleAccessChange(module, true);

    group.permissions.forEach(
      (permission) => {
        if (
          !isActionChecked(
            module,
            permission,
          )
        ) {
          onChange(
            module,
            permission,
            true,
          );
        }
      },
    );
  };

  const clearModule = (
    module: string,
  ) => {
    const group = permissionGroups.find(
      (item) => item.title === module,
    );

    if (!group) {
      return;
    }

    group.permissions.forEach(
      (permission) => {
        if (
          isActionChecked(
            module,
            permission,
          )
        ) {
          onChange(
            module,
            permission,
            false,
          );
        }
      },
    );

    onModuleAccessChange(
      module,
      false,
    );
  };

  const totalModules =
    permissionGroups.length;

  const enabledModules =
    permissionGroups.filter(
      (group) =>
        isModuleEnabled(group.title),
    ).length;

  const totalActions =
    permissionGroups.reduce(
      (total, group) =>
        total + group.permissions.length,
      0,
    );

  const selectedActions =
    permissionGroups.reduce(
      (total, group) =>
        total +
        getSelectedCount(
          group.title,
        ),
      0,
    );

  const selectAllPermissions = () => {
    permissionGroups.forEach(
      (group) => {
        selectAllModule(group.title);
      },
    );
  };

  const clearAllPermissions = () => {
    permissionGroups.forEach(
      (group) => {
        clearModule(group.title);
      },
    );
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <CardTitle>
              Permission Matrix
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Control module access and individual actions for this role.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
              {enabledModules}/{totalModules} modules
            </div>

            <div className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
              {selectedActions}/{totalActions} actions
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={selectAllPermissions}
          >
            <Check className="mr-2 h-4 w-4" />
            Select All
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={clearAllPermissions}
          >
            <Minus className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {permissionGroups.map(
            (group) => {
              const enabled =
                isModuleEnabled(
                  group.title,
                );

              const selectedCount =
                getSelectedCount(
                  group.title,
                );

              const allSelected =
                selectedCount ===
                  group.permissions.length &&
                group.permissions.length > 0;

              return (
                <div
                  key={group.title}
                  className="rounded-xl border bg-background"
                >
                  <div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={enabled}
                        onCheckedChange={(
                          checked,
                        ) => {
                          if (
                            checked === true
                          ) {
                            onModuleAccessChange(
                              group.title,
                              true,
                            );
                          } else {
                            clearModule(
                              group.title,
                            );
                          }
                        }}
                      />

                      <div>
                        <p className="font-semibold">
                          {group.title}
                        </p>

                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {group.description}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {enabled
                            ? `${selectedCount} of ${group.permissions.length} actions selected`
                            : "Module access disabled"}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={!enabled}
                        onClick={() =>
                          selectAllModule(
                            group.title,
                          )
                        }
                      >
                        {allSelected
                          ? "All Selected"
                          : "Select All"}
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={!enabled}
                        onClick={() =>
                          clearModule(
                            group.title,
                          )
                        }
                      >
                        Clear
                      </Button>
                    </div>
                  </div>

                  <div className="border-t p-4">
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {group.permissions.map(
                        (permission) => (
                          <label
                            key={`${group.title}-${permission}`}
                            className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                              enabled
                                ? "cursor-pointer hover:bg-muted/50"
                                : "cursor-not-allowed opacity-50"
                            }`}
                          >
                            <Checkbox
                              checked={isActionChecked(
                                group.title,
                                permission,
                              )}
                              disabled={!enabled}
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
                </div>
              );
            },
          )}
        </div>
      </CardContent>
    </Card>
  );
}