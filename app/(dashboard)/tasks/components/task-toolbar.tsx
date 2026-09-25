"use client";

import {
  Kanban,
  List,
  Plus,
  Search,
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

export type TaskViewMode =
  | "list"
  | "kanban";

interface TaskToolbarProps {
  search: string;
  onSearchChange: (
    value: string,
  ) => void;

  status: string;
  onStatusChange: (
    value: string,
  ) => void;

  priority: string;
  onPriorityChange: (
    value: string,
  ) => void;

  project: string;
  onProjectChange: (
    value: string,
  ) => void;

  viewMode: TaskViewMode;
  onViewModeChange: (
    value: TaskViewMode,
  ) => void;

  onCreateTask: () => void;
}

export function TaskToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  project,
  onProjectChange,
  viewMode,
  onViewModeChange,
  onCreateTask,
}: TaskToolbarProps) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex flex-col gap-4">
        {/* Search */}
        <div className="relative w-full">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />

          <Input
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value,
              )
            }
            placeholder="Search tasks, assignees, projects..."
            className="pl-10"
          />
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Filters */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {/* Status */}
            <Select
              value={status}
              onValueChange={(v) => onStatusChange(v ?? "")}
            >
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="All Status">
                  All Status
                </SelectItem>

                <SelectItem value="Todo">
                  Todo
                </SelectItem>

                <SelectItem value="In Progress">
                  In Progress
                </SelectItem>

                <SelectItem value="Completed">
                  Completed
                </SelectItem>
              </SelectContent>
            </Select>

            {/* Priority */}
            <Select
              value={priority}
              onValueChange={(v) => onPriorityChange(v ?? "")}
            >
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="All Priority" />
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

            {/* Project */}
            <Select
              value={project}
              onValueChange={(v) => onProjectChange(v ?? "")}
            >
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="All Projects" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="All Projects">
                  All Projects
                </SelectItem>

                <SelectItem value="HRMS">
                  HRMS
                </SelectItem>

                <SelectItem value="Workforce Hub">
                  Workforce Hub
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* View Switcher */}
            <div className="flex items-center rounded-lg border p-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() =>
                  onViewModeChange("list")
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

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() =>
                  onViewModeChange("kanban")
                }
                className={cn(
                  "gap-2",
                  viewMode === "kanban" &&
                    "bg-muted",
                )}
              >
                <Kanban className="h-4 w-4" />
                Kanban
              </Button>
            </div>

            {/* Create Task */}
            <Button
              type="button"
              onClick={onCreateTask}
            >
              <Plus className="mr-2 h-4 w-4" />
              New Task
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}