"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Package,
  Phone,
  Sparkles,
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

import { Badge } from "@/components/ui/badge";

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

  const fullName =
    `${employee.firstName} ${employee.lastName}`;

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent className="overflow-y-auto sm:max-w-2xl">
        <SheetHeader>
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UserRound className="h-7 w-7" />
            </div>

            <div className="min-w-0 flex-1">
              <SheetTitle className="truncate text-xl">
                {fullName}
              </SheetTitle>

              <SheetDescription>
                {employee.employeeId} ·{" "}
                {employee.designation}
              </SheetDescription>

              <div className="mt-2 flex flex-wrap gap-2">
                <EmployeeStatusBadge
                  status={employee.status}
                />

                <Badge variant="secondary">
                  {employee.employmentType}
                </Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-7 px-4 pb-8">
          <section className="space-y-3">
            <SectionHeading
              title="Basic Information"
              description="Core employee and organizational information."
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoRow
                icon={UserRound}
                label="Employee ID"
                value={employee.employeeId}
              />

              <InfoRow
                icon={CalendarDays}
                label="Joining Date"
                value={employee.joinDate}
              />

              <InfoRow
                icon={BriefcaseBusiness}
                label="Department"
                value={employee.department}
              />

              <InfoRow
                icon={BriefcaseBusiness}
                label="Designation"
                value={employee.designation}
              />

              <InfoRow
                icon={Users}
                label="Reporting Manager"
                value={employee.manager}
              />

              <InfoRow
                icon={BriefcaseBusiness}
                label="Employment Type"
                value={employee.employmentType}
              />

              <InfoRow
                icon={MapPin}
                label="Work Location"
                value={employee.workLocation}
              />

              <InfoRow
                icon={Mail}
                label="Email"
                value={employee.email}
              />
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeading
              title="Emergency Contact"
              description="Emergency contact information for the employee."
            />

            <div className="rounded-xl border p-4">
              <div className="space-y-3">
                <InfoRow
                  icon={UserRound}
                  label="Name"
                  value={
                    employee.emergencyContact.name
                  }
                />

                <InfoRow
                  icon={Users}
                  label="Relationship"
                  value={
                    employee.emergencyContact.relationship
                  }
                />

                <InfoRow
                  icon={Phone}
                  label="Phone"
                  value={
                    employee.emergencyContact.phone
                  }
                />

                {employee.emergencyContact.email && (
                  <InfoRow
                    icon={Mail}
                    label="Email"
                    value={
                      employee.emergencyContact.email
                    }
                  />
                )}
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeading
              title="Skills"
              description="Professional and technical skills."
            />

            {employee.skills.length === 0 ? (
              <EmptyState text="No skills added." />
            ) : (
              <div className="flex flex-wrap gap-2">
                {employee.skills.map(
                  (skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                    >
                      {skill}
                    </Badge>
                  ),
                )}
              </div>
            )}
          </section>

          <section className="space-y-3">
            <SectionHeading
              title="Education"
              description="Academic background and qualifications."
            />

            {employee.education.length === 0 ? (
              <EmptyState text="No education records added." />
            ) : (
              <div className="space-y-3">
                {employee.education.map(
                  (education) => (
                    <div
                      key={education.id}
                      className="rounded-xl border p-4"
                    >
                      <div className="flex gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <GraduationCap className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="font-medium">
                            {education.degree}
                          </p>

                          <p className="text-sm text-muted-foreground">
                            {education.institution}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {education.year}
                          </p>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}
          </section>

          <section className="space-y-3">
            <SectionHeading
              title="Work Experience"
              description="Previous employment history."
            />

            {employee.workExperience.length ===
            0 ? (
              <EmptyState text="No previous work experience added." />
            ) : (
              <div className="space-y-3">
                {employee.workExperience.map(
                  (experience) => (
                    <div
                      key={experience.id}
                      className="rounded-xl border p-4"
                    >
                      <div className="flex gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <BriefcaseBusiness className="h-4 w-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="font-medium">
                            {
                              experience.designation
                            }
                          </p>

                          <p className="text-sm text-muted-foreground">
                            {experience.company}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {experience.startDate}{" "}
                            -{" "}
                            {experience.endDate}
                          </p>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}
          </section>

          <section className="space-y-3">
            <SectionHeading
              title="Documents"
              description="Employee documents and identity records."
            />

            {employee.documents.length === 0 ? (
              <EmptyState text="No documents uploaded." />
            ) : (
              <div className="space-y-3">
                {employee.documents.map(
                  (document) => (
                    <div
                      key={document.id}
                      className="flex items-center justify-between gap-3 rounded-xl border p-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <FileText className="h-4 w-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            {document.name}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {document.type} ·{" "}
                            {document.uploadedAt}
                          </p>
                        </div>
                      </div>

                      <Badge variant="secondary">
                        Document
                      </Badge>
                    </div>
                  ),
                )}
              </div>
            )}
          </section>

          <section className="space-y-3">
            <SectionHeading
              title="Assigned Assets"
              description="Company assets currently assigned to the employee."
            />

            {employee.assignedAssets.length ===
            0 ? (
              <EmptyState text="No assets assigned." />
            ) : (
              <div className="space-y-3">
                {employee.assignedAssets.map(
                  (asset) => (
                    <div
                      key={asset.id}
                      className="rounded-xl border p-4"
                    >
                      <div className="flex gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Package className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="font-medium">
                            {asset.name}
                          </p>

                          <p className="text-sm text-muted-foreground">
                            Asset ID:{" "}
                            {asset.assetId}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            Assigned:{" "}
                            {asset.assignedAt}
                          </p>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}
          </section>

          <section className="space-y-3">
            <SectionHeading
              title="Employee Timeline"
              description="Important employee lifecycle events."
            />

            {employee.timeline.length === 0 ? (
              <EmptyState text="No timeline events recorded." />
            ) : (
              <div className="relative space-y-4">
                <div className="absolute bottom-2 left-4 top-2 w-px bg-border" />

                {employee.timeline
                  .slice()
                  .sort(
                    (a, b) =>
                      new Date(
                        b.date,
                      ).getTime() -
                      new Date(
                        a.date,
                      ).getTime(),
                  )
                  .map((event) => (
                    <div
                      key={event.id}
                      className="relative flex gap-4"
                    >
                      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-background text-primary">
                        <TimelineIcon
                          type={event.type}
                        />
                      </div>

                      <div className="flex-1 rounded-xl border p-4">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="font-medium">
                              {event.title}
                            </p>

                            <p className="mt-1 text-sm text-muted-foreground">
                              {
                                event.description
                              }
                            </p>
                          </div>

                          <Badge
                            variant="secondary"
                            className="w-fit"
                          >
                            {event.type}
                          </Badge>
                        </div>

                        <p className="mt-2 text-xs text-muted-foreground">
                          {event.date}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </section>

          <div className="rounded-xl border bg-muted/30 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

              <div>
                <p className="font-medium">
                  Employee Profile
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {fullName} currently works in{" "}
                  {employee.department} as{" "}
                  {employee.designation}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h3 className="font-semibold">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function EmptyState({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-xl border border-dashed p-5 text-sm text-muted-foreground">
      {text}
    </div>
  );
}

function TimelineIcon({
  type,
}: {
  type: Employee["timeline"][number]["type"];
}) {
  switch (type) {
    case "Joining":
      return (
        <CalendarDays className="h-4 w-4" />
      );

    case "Promotion":
      return (
        <Sparkles className="h-4 w-4" />
      );

    case "Department Change":
      return (
        <BriefcaseBusiness className="h-4 w-4" />
      );

    case "Salary Revision":
      return (
        <CheckCircle2 className="h-4 w-4" />
      );

    case "Achievement":
      return (
        <Sparkles className="h-4 w-4" />
      );

    default:
      return (
        <CalendarDays className="h-4 w-4" />
      );
  }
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
          {value || "--"}
        </p>
      </div>
    </div>
  );
}