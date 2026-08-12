"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  Mail,
  MapPin,
  UserRound,
  Users,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import type { Employee } from "../types/employee";

import { EmployeeStatusBadge } from "./employee-status-badge";

interface EmployeeDetailsSheetProps {
  employee: Employee | null;

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export function EmployeeDetailsSheet({
  employee,
  open,
  onOpenChange,
}: EmployeeDetailsSheetProps) {
  if (!employee) {
    return null;
  }

  const fullName = `${employee.firstName} ${employee.lastName}`;

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent className="overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UserRound className="h-7 w-7" />
            </div>

            <div className="min-w-0">
              <SheetTitle className="truncate text-xl">
                {fullName}
              </SheetTitle>

              <SheetDescription>
                {employee.employeeId} ·{" "}
                {employee.designation}
              </SheetDescription>

              <div className="mt-2">
                <EmployeeStatusBadge
                  status={
                    employee.status
                  }
                />
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-6 px-4 pb-6">
          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Contact
              </h3>

              <p className="text-sm text-muted-foreground">
                Employee contact information.
              </p>
            </div>

            <InfoRow
              icon={Mail}
              label="Email"
              value={employee.email}
            />
          </section>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Employment
              </h3>

              <p className="text-sm text-muted-foreground">
                Current employment information and reporting structure.
              </p>
            </div>

            <InfoRow
              icon={BriefcaseBusiness}
              label="Department"
              value={
                employee.department
              }
            />

            <InfoRow
              icon={BriefcaseBusiness}
              label="Designation"
              value={
                employee.designation
              }
            />

            <InfoRow
              icon={Users}
              label="Reporting Manager"
              value={employee.manager}
            />

            <InfoRow
              icon={BriefcaseBusiness}
              label="Employment Type"
              value={
                employee.employmentType
              }
            />
          </section>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Work Details
              </h3>

              <p className="text-sm text-muted-foreground">
                Employee location and joining information.
              </p>
            </div>

            <InfoRow
              icon={MapPin}
              label="Work Location"
              value={
                employee.workLocation
              }
            />

            <InfoRow
              icon={CalendarDays}
              label="Join Date"
              value={employee.joinDate}
            />
          </section>

          <div className="rounded-xl border bg-muted/30 p-4">
            <div className="flex items-start gap-3">
              <UserRound className="mt-0.5 h-4 w-4 text-primary" />

              <div>
                <p className="font-medium">
                  Employee Profile
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {fullName} is currently
                  working in the{" "}
                  {
                    employee.department
                  }{" "}
                  department as a{" "}
                  {
                    employee.designation
                  }.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />

      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">
          {label}
        </p>

        <p className="mt-1 wrap-break-word text-sm font-medium">
          {value}
        </p>
      </div>
    </div>
  );
}