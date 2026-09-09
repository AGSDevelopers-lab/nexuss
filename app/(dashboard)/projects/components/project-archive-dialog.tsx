"use client";

import {
  Archive,
  ArchiveRestore,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Project } from "../types/project";

interface ProjectArchiveDialogProps {
  project: Project | null;

  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  onConfirm: (
    project: Project,
  ) => void;
}

export function ProjectArchiveDialog({
  project,
  open,
  onOpenChange,
  onConfirm,
}: ProjectArchiveDialogProps) {
  if (!project) {
    return null;
  }

  const isArchived =
    project.isArchived;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {isArchived ? (
              <ArchiveRestore className="h-5 w-5" />
            ) : (
              <Archive className="h-5 w-5" />
            )}
          </div>

          <DialogTitle>
            {isArchived
              ? "Restore Project?"
              : "Archive Project?"}
          </DialogTitle>

          <DialogDescription>
            {isArchived ? (
              <>
                Restore{" "}
                <strong>
                  {project.name}
                </strong>{" "}
                to the active project views. Its milestones,
                documents, budget and history will remain intact.
              </>
            ) : (
              <>
                Archive{" "}
                <strong>
                  {project.name}
                </strong>
                . The project will leave active project
                views, but its milestones, documents, budget
                and history will be preserved.
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              onOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={() => {
              onConfirm(project);
              onOpenChange(false);
            }}
          >
            {isArchived
              ? "Restore Project"
              : "Archive Project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}