"use client";

import type {
  Project,
  ProjectStatus,
} from "../types/project";

import { ProjectCard } from "./project-card";

interface ProjectKanbanProps {
  projects: Project[];

  onView: (
    project: Project,
  ) => void;

  onEdit: (
    project: Project,
  ) => void;

  onArchive: (
    project: Project,
  ) => void;

  onRestore: (
    project: Project,
  ) => void;

  onDelete: (
    project: Project,
  ) => void;
}

const columns: ProjectStatus[] = [
  "Planning",
  "In Progress",
  "On Hold",
  "Completed",
];

export function ProjectKanban({
  projects,
  onView,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
}: ProjectKanbanProps) {
  return (
    <div className="grid gap-5 xl:grid-cols-4">
      {columns.map((status) => {
        const columnProjects =
          projects.filter(
            (project) =>
              project.status ===
              status,
          );

        return (
          <div
            key={status}
            className="min-w-0 rounded-xl border bg-muted/20 p-3"
          >
            <div className="mb-4 flex items-center justify-between px-1">
              <div>
                <h2 className="text-sm font-semibold">
                  {status}
                </h2>

                <p className="text-xs text-muted-foreground">
                  {
                    columnProjects.length
                  }{" "}
                  {columnProjects.length ===
                  1
                    ? "project"
                    : "projects"}
                </p>
              </div>

              <div className="flex h-7 min-w-7 items-center justify-center rounded-full bg-background px-2 text-xs font-medium">
                {columnProjects.length}
              </div>
            </div>

            <div className="space-y-4">
              {columnProjects.map(
                (project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onView={
                      onView
                    }
                    onEdit={
                      onEdit
                    }
                    onArchive={
                      onArchive
                    }
                    onRestore={
                      onRestore
                    }
                    onDelete={
                      onDelete
                    }
                  />
                ),
              )}

              {columnProjects.length ===
                0 && (
                <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                  No projects
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}