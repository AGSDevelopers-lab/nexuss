"use client";

import {
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  MoreHorizontal,
  Pencil,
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
  Progress,
} from "@/components/ui/progress";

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

import type { Department } from "../types/department";

interface DepartmentsTableProps {
  departments: Department[];

  onView: (department: Department) => void;

  onEdit: (department: Department) => void;

  onDelete: (department: Department) => void;
}

export function DepartmentsTable({
  departments,
  onView,
  onEdit,
  onDelete,
}: DepartmentsTableProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>
              Departments
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Department structure, teams, projects and budget performance.
            </p>
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {departments.length}{" "}
            {departments.length === 1
              ? "department"
              : "departments"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        {departments.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-medium">
              No departments found
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">
                  Department
                </TableHead>

                <TableHead>
                  Department Head
                </TableHead>

                <TableHead>
                  Employees
                </TableHead>

                <TableHead>
                  Projects
                </TableHead>

                <TableHead>
                  Budget
                </TableHead>

                <TableHead>
                  Performance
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
              {departments.map(
                (department) => {
                  const budgetUsage =
                    department.budget >
                    0
                      ? Math.min(
                          Math.round(
                            (department.spent /
                              department.budget) *
                              100,
                          ),
                          100,
                        )
                      : 0;

                  return (
                    <TableRow
                      key={department.id}
                    >
                      <TableCell className="pl-6">
                        <button
                          type="button"
                          onClick={() =>
                            onView(
                              department,
                            )
                          }
                          className="text-left"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <Building2 className="h-4 w-4" />
                            </div>

                            <div>
                              <p className="font-medium transition-colors hover:text-primary">
                                {department.name}
                              </p>

                              <p className="text-xs text-muted-foreground">
                                {department.code}{" "}
                                ·{" "}
                                {department.location}
                              </p>
                            </div>
                          </div>
                        </button>
                      </TableCell>

                      <TableCell>
                        {department.manager}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />

                          {department.employees}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2">
                          <BriefcaseBusiness className="h-4 w-4 text-muted-foreground" />

                          {department.assignedProjects}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="min-w-32 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-sm">
                            <CircleDollarSign className="h-4 w-4 text-muted-foreground" />

                            ₹
                            {department.spent.toLocaleString(
                              "en-IN",
                            )}
                          </div>

                          <Progress
                            value={
                              budgetUsage
                            }
                          />

                          <p className="text-[11px] text-muted-foreground">
                            of ₹
                            {department.budget.toLocaleString(
                              "en-IN",
                            )}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="min-w-24 space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span>
                              Performance
                            </span>

                            <span className="font-medium">
                              {
                                department.performance
                              }%
                            </span>
                          </div>

                          <Progress
                            value={
                              department.performance
                            }
                          />
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant={
                            department.status ===
                            "Active"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {
                            department.status
                          }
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
                                aria-label={`Actions for ${department.name}`}
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            }
                          />

                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() =>
                                onView(
                                  department,
                                )
                              }
                            >
                              View Details
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              onClick={() =>
                                onEdit(
                                  department,
                                )
                              }
                            >
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit Department
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              onClick={() =>
                                onDelete(
                                  department,
                                )
                              }
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete Department
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                },
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}