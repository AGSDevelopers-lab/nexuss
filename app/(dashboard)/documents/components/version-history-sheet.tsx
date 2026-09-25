"use client";

import {
  CalendarDays,
  Clock3,
  FileText,
  Upload,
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

interface VersionHistorySheetProps {
  document: DocumentRecord | null;

  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;
}

export function VersionHistorySheet({
  document,
  open,
  onOpenChange,
}: VersionHistorySheetProps) {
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
          <SheetTitle>
            Version History
          </SheetTitle>

          <SheetDescription>
            {document.name}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-4 px-4 pb-8">
          {document.versions.map(
            (version, index) => (
              <div
                key={version.id}
                className="rounded-xl border p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {index === 0 ? (
                        <Upload className="h-4 w-4" />
                      ) : (
                        <FileText className="h-4 w-4" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">
                          Version{" "}
                          {version.version}
                        </p>

                        {index === 0 && (
                          <Badge>
                            Current
                          </Badge>
                        )}
                      </div>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {version.notes}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  <Meta
                    icon={UserRound}
                    value={
                      version.uploadedBy
                    }
                  />

                  <Meta
                    icon={CalendarDays}
                    value={
                      version.uploadedAt
                    }
                  />

                  <Meta
                    icon={Clock3}
                    value={version.size}
                  />
                </div>
              </div>
            ),
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Meta({
  icon: Icon,
  value,
}: {
  icon: React.ElementType;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <Icon className="h-3.5 w-3.5" />
      <span className="truncate">
        {value}
      </span>
    </div>
  );
}