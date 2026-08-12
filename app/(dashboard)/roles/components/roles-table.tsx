"use client";

import {
  MoreHorizontal,
  Pencil,
  Shield,
  Trash2,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Role } from "../types/role";

interface RolesTableProps {
  roles: Role[];

  onView: (
    role: Role,
  ) => void;

  onEdit: (
    role: Role,
  ) => void;

  onDelete: (
    role: Role,
  ) => void;

  onStatusChange: (
    role: Role,
  ) => void;
}

export function RolesTable({
  roles,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}: RolesTableProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <CardTitle>
              Roles
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage system and organization-defined access roles.
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {roles.length}{" "}
            {roles.length === 1
              ? "role"
              : "roles"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        {roles.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <Shield className="h-5 w-5 text-muted-foreground" />
            </div>

            <p className="mt-3 font-medium">
              No roles found
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">
                  Role
                </TableHead>

                <TableHead>
                  Type
                </TableHead>

                <TableHead>
                  Users
                </TableHead>

                <TableHead>
                  Permissions
                </TableHead>

                <TableHead>
                  Status
                </TableHead>

                <TableHead className="pr-6 text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {roles.map((role) => {
                const permissionCount =
                  Object.values(
                    role.permissions,
                  ).reduce(
                    (
                      total,
                      actions,
                    ) =>
                      total +
                      actions.length,
                    0,
                  );

                return (
                  <TableRow
                    key={role.id}
                  >
                    <TableCell className="pl-6">
                      <button
                        type="button"
                        onClick={() =>
                          onView(role)
                        }
                        className="group flex items-center gap-3 text-left"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Shield className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="font-medium transition-colors group-hover:text-primary">
                            {role.name}
                          </p>

                          <p className="max-w-90 truncate text-xs text-muted-foreground">
                            {
                              role.description
                            }
                          </p>
                        </div>
                      </button>
                    </TableCell>

                    <TableCell>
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
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />

                        {role.users}
                      </div>
                    </TableCell>

                    <TableCell>
                      <span className="font-medium">
                        {permissionCount}
                      </span>

                      <span className="ml-1 text-xs text-muted-foreground">
                        actions
                      </span>
                    </TableCell>

                    <TableCell>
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
                    </TableCell>

                    <TableCell className="pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${role.name}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              onView(role)
                            }
                          >
                            View Permissions
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onEdit(role)
                            }
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Role
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onStatusChange(
                                role,
                              )
                            }
                          >
                            {role.status ===
                            "Active"
                              ? "Deactivate Role"
                              : "Activate Role"}
                          </DropdownMenuItem>

                          {role.type ===
                            "Custom" && (
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onClick={() =>
                                onDelete(
                                  role,
                                )
                              }
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete Role
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}