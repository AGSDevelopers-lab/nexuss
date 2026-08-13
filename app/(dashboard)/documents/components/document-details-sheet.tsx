"use client";

import {
  CalendarDays,
  FileText,
  Folder,
  HardDrive,
  Shield,
  UserRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import type { DocumentRecord } from "../types/document";

interface DocumentDetailsSheetProps {
  document: DocumentRecord | null;
  open: boolean;
  onOpenChange: (
    open: boolean,
  ) => void;
}

export function DocumentDetailsSheet({
  document,
  open,
  onOpenChange,
}: DocumentDetailsSheetProps) {
  if (!document) {
    return null;
  }

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent className="overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FileText className="h-7 w-7" />
            </div>

            <div className="min-w-0">
              <SheetTitle className="text-xl">
                {document.name}
              </SheetTitle>

              <SheetDescription className="truncate">
                {document.fileName}
              </SheetDescription>

              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="secondary">
                  {document.category}
                </Badge>

                <Badge
                  variant={
                    document.status ===
                    "Active"
                      ? "default"
                      : "secondary"
                  }
                >
                  {document.status}
                </Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-6 px-4 pb-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <Info
              icon={FileText}
              label="File Type"
              value={
                document.fileType
              }
            />

            <Info
              icon={HardDrive}
              label="File Size"
              value={document.size}
            />

            <Info
              icon={Folder}
              label="Category"
              value={
                document.category
              }
            />

            <Info
              icon={UserRound}
              label="Owner"
              value={document.owner}
            />

            <Info
              icon={CalendarDays}
              label="Created"
              value={
                document.createdAt
              }
            />

            <Info
              icon={CalendarDays}
              label="Updated"
              value={
                document.updatedAt
              }
            />
          </div>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Description
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {document.description ||
                  "No description provided."}
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Permissions
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Access currently configured for this document.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {document.permissions.permissions.map(
                (permission) => (
                  <Badge
                    key={permission}
                    variant="secondary"
                  >
                    {permission}
                  </Badge>
                ),
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">
                  Roles
                </p>

                <p className="mt-1 text-sm font-medium">
                  {document.permissions.roles.length
                    ? document.permissions.roles.join(
                        ", ",
                      )
                    : "None"}
                </p>
              </div>

              <div className="rounded-lg border p-4">
                <p className="text-xs text-muted-foreground">
                  Users
                </p>

                <p className="mt-1 text-sm font-medium">
                  {document.permissions.users.length
                    ? document.permissions.users.join(
                        ", ",
                      )
                    : "None"}
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <div>
              <h3 className="font-semibold">
                Version Information
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {document.versions.length}{" "}
                version
                {document.versions.length ===
                1
                  ? ""
                  : "s"} available.
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm font-medium">
                Current Version
              </p>

              <p className="mt-1 text-2xl font-bold">
                v
                {
                  document
                    .versions[0]
                    ?.version
                }
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {
                  document
                    .versions[0]
                    ?.uploadedAt
                }
              </p>
            </div>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Info({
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
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-4 w-4" />
        {label}
      </div>

      <p className="mt-1 text-sm font-medium">
        {value || "--"}
      </p>
    </div>
  );
}