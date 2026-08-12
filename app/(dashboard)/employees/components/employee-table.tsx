"use client";

import {
  BriefcaseBusiness,
  MapPin,
  MoreHorizontal,
  Pencil,
  Trash2,
  UserCircle2,
} from "lucide-react";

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

import type { Employee } from "../types/employee";

import { EmployeeStatusBadge } from "./employee-status-badge";

interface EmployeeTableProps {
  employees: Employee[];
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  onStatusChange: (employee: Employee) => void;
}

export function EmployeeTable({
  employees,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}: EmployeeTableProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <CardTitle>Employees</CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Employee records, reporting structure and employment information.
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {employees.length}{" "}
            {employees.length === 1 ? "employee" : "employees"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        {employees.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <UserCircle2 className="h-5 w-5 text-muted-foreground" />
            </div>

            <p className="mt-3 font-medium">
              No employees found
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <Table className="min-w-295">
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">
                  Employee
                </TableHead>

                <TableHead className="whitespace-nowrap">
                  ID
                </TableHead>

                <TableHead className="whitespace-nowrap">
                  Department
                </TableHead>

                <TableHead className="whitespace-nowrap">
                  Designation
                </TableHead>

                <TableHead className="whitespace-nowrap">
                  Manager
                </TableHead>

                <TableHead className="whitespace-nowrap">
                  Employment
                </TableHead>

                <TableHead className="whitespace-nowrap">
                  Location
                </TableHead>

                <TableHead className="whitespace-nowrap">
                  Status
                </TableHead>

                <TableHead className="pr-6 text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {employees.map((employee) => {
                const fullName =
                  `${employee.firstName} ${employee.lastName}`;

                return (
                  <TableRow key={employee.id}>
                    {/* Employee */}
                    <TableCell className="pl-6">
                      <button
                        type="button"
                        onClick={() => onView(employee)}
                        className="group flex max-w-[320px] items-center gap-3 text-left"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <UserCircle2 className="h-6 w-6" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold transition-colors group-hover:text-primary">
                            {fullName}
                          </p>

                          <div className="mt-0.5 flex min-w-0 items-center gap-2">
                            <span className="shrink-0 text-xs text-muted-foreground">
                              {employee.employeeId}
                            </span>

                            <span className="h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50" />

                            <span className="truncate text-xs text-muted-foreground">
                              {employee.email}
                            </span>
                          </div>
                        </div>
                      </button>
                    </TableCell>

                    {/* ID */}
                    <TableCell className="whitespace-nowrap font-medium">
                      {employee.employeeId}
                    </TableCell>

                    {/* Department */}
                    <TableCell className="whitespace-nowrap">
                      {employee.department}
                    </TableCell>

                    {/* Designation */}
                    <TableCell>
                      <span
                        className="block max-w-52.5 truncate"
                        title={employee.designation}
                      >
                        {employee.designation}
                      </span>
                    </TableCell>

                    {/* Manager */}
                    <TableCell className="whitespace-nowrap">
                      {employee.manager}
                    </TableCell>

                    {/* Employment */}
                    <TableCell className="whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <BriefcaseBusiness className="h-4 w-4 shrink-0 text-muted-foreground" />

                        <span>
                          {employee.employmentType}
                        </span>
                      </div>
                    </TableCell>

                    {/* Location */}
                    <TableCell className="whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />

                        <span>
                          {employee.workLocation}
                        </span>
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell className="whitespace-nowrap">
                      <EmployeeStatusBadge
                        status={employee.status}
                      />
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${fullName}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => onView(employee)}
                          >
                            View Details
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => onEdit(employee)}
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Employee
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onStatusChange(employee)
                            }
                          >
                            Change Status
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => onDelete(employee)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Employee
                          </DropdownMenuItem>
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