"use client";

import {
  CalendarDays,
  CircleDollarSign,
  FileText,
  ShieldAlert,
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

import type { Project } from "../types/project";

import { ProjectStatusBadge } from "./project-status-badge";

interface ProjectDetailsDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailsDialog({
  project,
  open,
  onOpenChange,
}: ProjectDetailsDialogProps) {
  if (!project) {
    return null;
  }

  const completedMilestones =
    project.milestones.filter(
      (milestone) => milestone.completed,
    ).length;

  const budgetPercentage =
    project.budget > 0
      ? Math.min(
          Math.round(
            (project.spent / project.budget) * 100,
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
            <div className="flex flex-wrap items-center gap-2">
              <ProjectStatusBadge
                status={project.status}
                priority={project.priority}
                risk={project.risk}
              />
            </div>

            <DialogTitle className="text-2xl">
              {project.name}
            </DialogTitle>

            <DialogDescription>
              {project.description}
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border p-4">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-4 w-4" />
                Team
              </div>

              <p className="font-semibold">
                {project.teamSize}
              </p>

              <p className="text-xs text-muted-foreground">
                members
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <CalendarDays className="h-4 w-4" />
                Deadline
              </div>

              <p className="font-semibold">
                {project.deadline}
              </p>

              <p className="text-xs text-muted-foreground">
                Project deadline
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <CircleDollarSign className="h-4 w-4" />
                Budget
              </div>

              <p className="font-semibold">
                ₹{project.budget.toLocaleString()}
              </p>

              <p className="text-xs text-muted-foreground">
                ₹{project.spent.toLocaleString()} spent
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldAlert className="h-4 w-4" />
                Risk
              </div>

              <p className="font-semibold">
                {project.risk}
              </p>

              <p className="text-xs text-muted-foreground">
                Current risk status
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">
                  Project Progress
                </h3>

                <p className="text-sm text-muted-foreground">
                  Overall delivery progress
                </p>
              </div>

              <span className="font-semibold">
                {project.progress}%
              </span>
            </div>

            <Progress value={project.progress} />
          </section>

          <section className="space-y-4">
            <div>
              <h3 className="font-semibold">
                Milestones
              </h3>

              <p className="text-sm text-muted-foreground">
                {completedMilestones} of{" "}
                {project.milestones.length} milestones
                completed
              </p>
            </div>

            <div className="space-y-3">
              {project.milestones.map(
                (milestone) => (
                  <div
                    key={milestone.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-2.5 w-2.5 rounded-full ${
                          milestone.completed
                            ? "bg-green-500"
                            : "bg-muted-foreground/30"
                        }`}
                      />

                      <div>
                        <p className="text-sm font-medium">
                          {milestone.title}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          Due {milestone.dueDate}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs text-muted-foreground">
                      {milestone.completed
                        ? "Completed"
                        : "Pending"}
                    </span>
                  </div>
                ),
              )}
            </div>
          </section>

          <section className="space-y-4">
            <div>
              <h3 className="font-semibold">
                Project Documents
              </h3>

              <p className="text-sm text-muted-foreground">
                Documents associated with this project
              </p>
            </div>

            {project.documents.length > 0 ? (
              <div className="space-y-2">
                {project.documents.map(
                  (document) => (
                    <div
                      key={document.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-primary" />

                        <div>
                          <p className="text-sm font-medium">
                            {document.name}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {document.type} ·{" "}
                            {document.size}
                          </p>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                No project documents uploaded.
              </div>
            )}
          </section>

          <section className="rounded-lg bg-muted/30 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Budget utilization
              </span>

              <span className="font-medium">
                {budgetPercentage}%
              </span>
            </div>

            <Progress
              value={budgetPercentage}
              className="mt-3"
            />
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}