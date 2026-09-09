"use client";

import {
  CopyPlus,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Badge,
} from "@/components/ui/badge";

import type { ProjectTemplate } from "../types/project-template";

interface ProjectTemplatesDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  templates: ProjectTemplate[];

  onUseTemplate: (
    template: ProjectTemplate,
  ) => void;

  onCreateTemplate: () => void;

  onEditTemplate: (
    template: ProjectTemplate,
  ) => void;

  onDeleteTemplate: (
    template: ProjectTemplate,
  ) => void;
}

export function ProjectTemplatesDialog({
  open,
  onOpenChange,
  templates,
  onUseTemplate,
  onCreateTemplate,
  onEditTemplate,
  onDeleteTemplate,
}: ProjectTemplatesDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <DialogTitle>
                Project Templates
              </DialogTitle>

              <DialogDescription>
                Create reusable project structures and start new projects faster.
              </DialogDescription>
            </div>

            <Button
              type="button"
              size="sm"
              onClick={onCreateTemplate}
            >
              <Plus className="mr-2 h-4 w-4" />
              New Template
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-3 py-4">
          {templates.length ===
          0 ? (
            <div className="rounded-xl border border-dashed p-10 text-center">
              <CopyPlus className="mx-auto h-8 w-8 text-muted-foreground" />

              <p className="mt-3 font-medium">
                No project templates
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Create your first reusable project template.
              </p>
            </div>
          ) : (
            templates.map(
              (template) => (
                <div
                  key={template.id}
                  className="rounded-xl border p-4"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">
                          {template.name}
                        </h3>

                        <Badge variant="secondary">
                          {
                            template.milestones
                              .length
                          }{" "}
                          milestones
                        </Badge>
                      </div>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {
                          template.description
                        }
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span className="rounded-md bg-muted px-2 py-1">
                          {template.defaultPriority} priority
                        </span>

                        <span className="rounded-md bg-muted px-2 py-1">
                          {template.defaultRisk} risk
                        </span>

                        <span className="rounded-md bg-muted px-2 py-1">
                          ₹
                          {template.defaultBudget.toLocaleString(
                            "en-IN",
                          )}
                        </span>

                        <span className="rounded-md bg-muted px-2 py-1">
                          {template.defaultTeamSize} team members
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() =>
                          onUseTemplate(
                            template,
                          )
                        }
                      >
                        <CopyPlus className="mr-2 h-4 w-4" />
                        Use Template
                      </Button>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          onEditTemplate(
                            template,
                          )
                        }
                      >
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() =>
                          onDeleteTemplate(
                            template,
                          )
                        }
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  </div>

                  <div className="mt-4 border-t pt-3">
                    <p className="text-xs font-medium text-muted-foreground">
                      Default milestone structure
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {template.milestones.map(
                        (milestone) => (
                          <span
                            key={milestone.id}
                            className="rounded-md border px-2 py-1 text-xs"
                          >
                            {milestone.title}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              ),
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}