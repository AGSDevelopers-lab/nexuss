"use client";

import {
  Archive,
  ArchiveRestore,
  CalendarDays,
  CircleDollarSign,
  MoreHorizontal,
  Pencil,
  ShieldAlert,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Progress } from "@/components/ui/progress";

import type { Project } from "../types/project";

import { ProjectStatusBadge } from "./project-status-badge";

interface ProjectCardProps {
  project: Project;

  onView: (
    project: Project,
  ) => void;

  onEdit: (
    project: Project,
  ) => void;

  onArchive: (
    project: Project,
  ) => void;

  onDelete?: (
    project: Project,
  ) => void;

  onRestore: (
    project: Project,
  ) => void;
}

const riskColor = {
  Low: "text-green-500",
  Medium: "text-yellow-500",
  High: "text-orange-500",
  Critical: "text-red-500",
};

export function ProjectCard({
  project,
  onView,
  onEdit,
  onArchive,
  onDelete,
  onRestore,
}: ProjectCardProps) {
  const completedMilestones =
    project.milestones.filter(
      (milestone) =>
        milestone.completed,
    ).length;

  const budgetPercentage =
    project.budget > 0
      ? Math.min(
          Math.round(
            (project.spent /
              project.budget) *
              100,
          ),
          100,
        )
      : 0;

  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <button
              type="button"
              onClick={() =>
                onView(project)
              }
              className="text-left"
            >
              <h3 className="truncate font-semibold transition-colors group-hover:text-primary">
                {project.name}
              </h3>
            </button>

            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {project.description}
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="shrink-0"
                  aria-label={`Actions for ${project.name}`}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              }
            />

            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() =>
                  onView(project)
                }
              >
                View Details
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() =>
                  onEdit(project)
                }
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>

              {project.isArchived ? (
                <DropdownMenuItem
                  onClick={() =>
                    onRestore(project)
                  }
                >
                  <ArchiveRestore className="mr-2 h-4 w-4" />
                  Restore Project
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  onClick={() =>
                    onArchive(project)
                  }
                >
                  <Archive className="mr-2 h-4 w-4" />
                  Archive Project
                </DropdownMenuItem>
              )}

              {onDelete && (
                <DropdownMenuItem
                  onClick={() =>
                    onDelete(project)
                  }
                  className="text-destructive focus:text-destructive"
                >
                  Delete Project
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <ProjectStatusBadge
          status={project.status}
          priority={project.priority}
          risk={project.risk}
        />
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Progress
            </span>

            <span className="font-medium">
              {project.progress}%
            </span>
          </div>

          <Progress
            value={project.progress}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-muted/40 p-3">
            <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" />
              Deadline
            </div>

            <p className="text-sm font-medium">
              {project.deadline}
            </p>
          </div>

          <div className="rounded-lg bg-muted/40 p-3">
            <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
              <Users className="h-3.5 w-3.5" />
              Team
            </div>

            <p className="text-sm font-medium">
              {project.teamSize} members
            </p>
          </div>
        </div>

        <div className="space-y-3 border-t pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <CircleDollarSign className="h-4 w-4 text-muted-foreground" />

              <span className="text-muted-foreground">
                Budget
              </span>
            </div>

            <span className="text-sm font-medium">
              ₹
              {project.spent.toLocaleString(
                "en-IN",
              )}{" "}
              / ₹
              {project.budget.toLocaleString(
                "en-IN",
              )}
            </span>
          </div>

          <Progress
            value={budgetPercentage}
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <ShieldAlert
              className={`h-4 w-4 ${riskColor[project.risk]}`}
            />

            <span className="text-muted-foreground">
              Risk
            </span>
          </div>

          <span className="font-medium">
            {project.risk}
          </span>
        </div>

        <div className="flex items-center justify-between border-t pt-4 text-sm">
          <span className="text-muted-foreground">
            Milestones
          </span>

          <span className="font-medium">
            {completedMilestones}/
            {project.milestones.length}{" "}
            completed
          </span>
        </div>
      </CardContent>
    </Card>
  );
}