"use client";

import {
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  MapPin,
  Users,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Progress } from "@/components/ui/progress";

import type { Department } from "../types/department";

interface DepartmentDetailsDialogProps {
  department: Department | null;

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export function DepartmentDetailsDialog({
  department,
  open,
  onOpenChange,
}: DepartmentDetailsDialogProps) {
  if (!department) {
    return null;
  }

  const budgetUsage =
    department.budget > 0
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
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                {department.code}
              </span>

              <span className="rounded-full border px-2.5 py-1 text-xs">
                {department.status}
              </span>
            </div>

            <DialogTitle className="text-2xl">
              {department.name}
            </DialogTitle>

            <DialogDescription>
              Department overview, team information, assigned projects and budget performance.
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard
              icon={Building2}
              label="Department Head"
              value={department.manager}
            />

            <InfoCard
              icon={Users}
              label="Employees"
              value={String(
                department.employees,
              )}
            />

            <InfoCard
              icon={BriefcaseBusiness}
              label="Assigned Projects"
              value={String(
                department.assignedProjects,
              )}
            />

            <InfoCard
              icon={MapPin}
              label="Location"
              value={department.location}
            />
          </div>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">
                  Department Performance
                </h3>

                <p className="text-sm text-muted-foreground">
                  Current department performance score.
                </p>
              </div>

              <span className="text-lg font-bold">
                {department.performance}%
              </span>
            </div>

            <Progress
              value={
                department.performance
              }
            />
          </section>

          <section className="rounded-xl border bg-muted/20 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <CircleDollarSign className="h-4 w-4 text-primary" />

                  <h3 className="font-semibold">
                    Department Budget
                  </h3>
                </div>

                <p className="mt-1 text-sm text-muted-foreground">
                  Budget utilization for this department.
                </p>
              </div>

              <span className="font-semibold">
                {budgetUsage}%
              </span>
            </div>

            <Progress
              value={budgetUsage}
              className="mt-4"
            />

            <div className="mt-3 flex justify-between text-xs text-muted-foreground">
              <span>
                ₹
                {department.spent.toLocaleString(
                  "en-IN",
                )}{" "}
                spent
              </span>

              <span>
                ₹
                {department.budget.toLocaleString(
                  "en-IN",
                )}{" "}
                budget
              </span>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border p-4">
      <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-4 w-4" />

        {label}
      </div>

      <p className="font-semibold">
        {value}
      </p>
    </div>
  );
}