"use client";

import {
  BriefcaseBusiness,
  Building2,
  Users,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Badge } from "@/components/ui/badge";

import type { Designation } from "../types/designation";

interface DesignationDetailsSheetProps {
  designation: Designation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DesignationDetailsSheet({
  designation,
  open,
  onOpenChange,
}: DesignationDetailsSheetProps) {
  if (!designation) {
    return null;
  }

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent className="overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BriefcaseBusiness className="h-7 w-7" />
            </div>

            <div className="min-w-0">
              <SheetTitle className="text-xl">
                {designation.title}
              </SheetTitle>

              <SheetDescription>
                {designation.level} ·{" "}
                {designation.department}
              </SheetDescription>

              <div className="mt-2">
                <Badge
                  variant={
                    designation.status ===
                    "Active"
                      ? "default"
                      : "secondary"
                  }
                >
                  {designation.status}
                </Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-6 px-4 pb-6">
          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Designation Overview
              </h3>

              <p className="text-sm text-muted-foreground">
                Core information about this job designation.
              </p>
            </div>

            <InfoRow
              icon={BriefcaseBusiness}
              label="Designation"
              value={designation.title}
            />

            <InfoRow
              icon={Building2}
              label="Department"
              value={designation.department}
            />

            <InfoRow
              icon={BriefcaseBusiness}
              label="Level"
              value={designation.level}
            />

            <InfoRow
              icon={Users}
              label="Employees"
              value={String(designation.employees)}
            />
          </section>

          <div className="rounded-xl border bg-muted/30 p-4">
            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-4 w-4 text-primary" />

              <div>
                <p className="font-medium">
                  Employee Distribution
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {designation.employees}{" "}
                  {designation.employees === 1
                    ? "employee is"
                    : "employees are"}{" "}
                  currently associated with the{" "}
                  {designation.title} designation.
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

        <p className="mt-1 text-sm font-medium">
          {value}
        </p>
      </div>
    </div>
  );
}