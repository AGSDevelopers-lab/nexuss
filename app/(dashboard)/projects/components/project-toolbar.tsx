"use client";

import {
  Archive,
  KanbanSquare,
  List,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";

export type ProjectViewMode =
  | "kanban"
  | "list";

export type ProjectScope =
  | "active"
  | "archived"
  | "all";

interface ProjectToolbarProps {
  search: string;
  onSearchChange: (
    value: string,
  ) => void;

  status: string;
  onStatusChange: (
    value: string | null,
  ) => void;

  priority: string;
  onPriorityChange: (
    value: string | null,
  ) => void;

  scope: ProjectScope;
  onScopeChange: (
    value: ProjectScope,
  ) => void;

  viewMode: ProjectViewMode;
  onViewModeChange: (
    value: ProjectViewMode,
  ) => void;

  onCreateProject: () => void;

  onOpenTemplates: () => void;
}

const SCOPE_LABELS: Record<ProjectScope, string> = {
  active: "Active Projects",
  archived: "Archived Projects",
  all: "All Projects",
};

export function ProjectToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  scope,
  onScopeChange,
  viewMode,
  onViewModeChange,
  onCreateProject,
  onOpenTemplates,
}: ProjectToolbarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value,
              )
            }
            placeholder="Search projects, clients, managers..."
            className="h-10 pl-10"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:flex lg:items-center">
          <Select
            value={scope}
            items={SCOPE_LABELS}
            onValueChange={(value) =>
              onScopeChange(
                value as ProjectScope,
              )
            }
          >
            <SelectTrigger className="w-full sm:w-44">
              <Archive className="mr-2 h-4 w-4 text-muted-foreground" />

              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="active">
                Active Projects
              </SelectItem>

              <SelectItem value="archived">
                Archived Projects
              </SelectItem>

              <SelectItem value="all">
                All Projects
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={status}
            onValueChange={onStatusChange}
          >
            <SelectTrigger className="w-full sm:w-40">
              <SlidersHorizontal className="mr-2 h-4 w-4 text-muted-foreground" />

              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Status">
                All Status
              </SelectItem>

              <SelectItem value="Planning">
                Planning
              </SelectItem>

              <SelectItem value="In Progress">
                In Progress
              </SelectItem>

              <SelectItem value="Completed">
                Completed
              </SelectItem>

              <SelectItem value="On Hold">
                On Hold
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={priority}
            onValueChange={
              onPriorityChange
            }
          >
            <SelectTrigger className="w-full sm:w-40">
              <SlidersHorizontal className="mr-2 h-4 w-4 text-muted-foreground" />

              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All Priority">
                All Priority
              </SelectItem>

              <SelectItem value="High">
                High
              </SelectItem>

              <SelectItem value="Medium">
                Medium
              </SelectItem>

              <SelectItem value="Low">
                Low
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border bg-card p-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                onViewModeChange(
                  "kanban",
                )
              }
              className={cn(
                "gap-2",
                viewMode === "kanban" &&
                  "bg-muted",
              )}
            >
              <KanbanSquare className="h-4 w-4" />
              Kanban
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                onViewModeChange(
                  "list",
                )
              }
              className={cn(
                "gap-2",
                viewMode === "list" &&
                  "bg-muted",
              )}
            >
              <List className="h-4 w-4" />
              List
            </Button>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={
              onOpenTemplates
            }
          >
            Project Templates
          </Button>
        </div>

        <Button
          type="button"
          onClick={
            onCreateProject
          }
        >
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>
    </div>
  );
}