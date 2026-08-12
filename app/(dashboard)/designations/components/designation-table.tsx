"use client";

import {
  BriefcaseBusiness,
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

import type { Designation } from "../types/designation";

interface DesignationTableProps {
  designations: Designation[];

  onView: (
    designation: Designation,
  ) => void;

  onEdit: (
    designation: Designation,
  ) => void;

  onDelete: (
    designation: Designation,
  ) => void;
}

export function DesignationTable({
  designations,
  onView,
  onEdit,
  onDelete,
}: DesignationTableProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <CardTitle>
              Designations
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Job titles, grades, departments and employee distribution.
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {designations.length}{" "}
            {designations.length === 1
              ? "designation"
              : "designations"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        {designations.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <BriefcaseBusiness className="h-5 w-5 text-muted-foreground" />
            </div>

            <p className="mt-3 font-medium">
              No designations found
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
                  Designation
                </TableHead>

                <TableHead>
                  Department
                </TableHead>

                <TableHead>
                  Level
                </TableHead>

                <TableHead>
                  Employees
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
              {designations.map(
                (designation) => (
                  <TableRow
                    key={designation.id}
                  >
                    <TableCell className="pl-6">
                      <button
                        type="button"
                        onClick={() =>
                          onView(
                            designation,
                          )
                        }
                        className="group flex items-center gap-3 text-left"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <BriefcaseBusiness className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="font-medium transition-colors group-hover:text-primary">
                            {designation.title}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {
                              designation.level
                            }{" "}
                            ·{" "}
                            {
                              designation.department
                            }
                          </p>
                        </div>
                      </button>
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      {
                        designation.department
                      }
                    </TableCell>

                    <TableCell>
                      <Badge variant="secondary">
                        {designation.level}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />

                        {
                          designation.employees
                        }
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          designation.status ===
                          "Active"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {
                          designation.status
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
                              aria-label={`Actions for ${designation.title}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              onView(
                                designation,
                              )
                            }
                          >
                            View Details
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onEdit(
                                designation,
                              )
                            }
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Designation
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() =>
                              onDelete(
                                designation,
                              )
                            }
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Designation
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}