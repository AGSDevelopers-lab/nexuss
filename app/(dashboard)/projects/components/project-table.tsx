"use client";

import {
  Archive,
  ArchiveRestore,
  CalendarDays,
  FolderKanban,
  MoreHorizontal,
  Pencil,
  ShieldAlert,
  Trash2,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Project } from "../types/project";

import { ProjectStatusBadge } from "./project-status-badge";

interface ProjectTableProps {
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

const riskColor = {
  Low: "text-green-500",
  Medium: "text-yellow-500",
  High: "text-orange-500",
  Critical: "text-red-500",
} as const;

export function ProjectTable({
  projects,
  onView,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
}: ProjectTableProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle>
              Projects
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Project delivery, budget, timeline and risk information.
            </p>
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {projects.length}{" "}
            {projects.length === 1
              ? "project"
              : "projects"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        <Table className="min-w-260">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-6">
                Project
              </TableHead>

              <TableHead>
                Manager
              </TableHead>

              <TableHead>
                Team
              </TableHead>

              <TableHead>
                Progress
              </TableHead>

              <TableHead>
                Deadline
              </TableHead>

              <TableHead>
                Status
              </TableHead>

              <TableHead>
                Risk
              </TableHead>

              <TableHead className="pr-6 text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {projects.length ===
            0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="h-32 text-center text-muted-foreground"
                >
                  No projects found.
                </TableCell>
              </TableRow>
            ) : (
              projects.map(
                (project) => (
                  <TableRow
                    key={project.id}
                  >
                    <TableCell className="pl-6">
                      <button
                        type="button"
                        onClick={() =>
                          onView(
                            project,
                          )
                        }
                        className="flex items-center gap-2 text-left"
                      >
                        <FolderKanban className="h-4 w-4 text-primary" />

                        <div>
                          <span className="font-medium transition-colors hover:text-primary">
                            {
                              project.name
                            }
                          </span>

                          {project.isArchived && (
                            <p className="text-xs text-muted-foreground">
                              Archived
                            </p>
                          )}
                        </div>
                      </button>
                    </TableCell>

                    <TableCell>
                      {project.manager}
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />

                        {project.teamSize}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="min-w-28">
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">
                            Progress
                          </span>

                          <span className="font-medium">
                            {
                              project.progress
                            }
                            %
                          </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{
                              width: `${project.progress}%`,
                            }}
                          />
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />

                        {
                          project.deadline
                        }
                      </div>
                    </TableCell>

                    <TableCell>
                      <ProjectStatusBadge
                        status={
                          project.status
                        }
                        priority={
                          project.priority
                        }
                      />
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <ShieldAlert
                          className={`h-4 w-4 ${riskColor[project.risk]}`}
                        />

                        <span>
                          {
                            project.risk
                          }
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${project.name}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent
                          align="end"
                          className="w-48"
                        >
                          <DropdownMenuItem
                            onClick={() =>
                              onView(
                                project,
                              )
                            }
                          >
                            <FolderKanban className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onEdit(
                                project,
                              )
                            }
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Project
                          </DropdownMenuItem>

                          {project.isArchived ? (
                            <DropdownMenuItem
                              onClick={() =>
                                onRestore(
                                  project,
                                )
                              }
                            >
                              <ArchiveRestore className="mr-2 h-4 w-4" />
                              Restore Project
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              onClick={() =>
                                onArchive(
                                  project,
                                )
                              }
                            >
                              <Archive className="mr-2 h-4 w-4" />
                              Archive Project
                            </DropdownMenuItem>
                          )}

                          <DropdownMenuItem
                            onClick={() =>
                              onDelete(
                                project,
                              )
                            }
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Project
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ),
              )
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}