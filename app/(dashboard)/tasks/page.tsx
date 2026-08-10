"use client";

import { useState } from "react";

import {
  TaskDialog,
  TaskHeader,
  TaskTable,
  TaskToolbar,
} from "./components";

import type { TaskViewMode } from "./components";

import { tasks as initialTasks } from "./constants/tasks";
import type { Task } from "./types/task";

export default function TasksPage() {
  const [tasks, setTasks] =
    useState<Task[]>(initialTasks);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("All Status");

  const [priority, setPriority] =
    useState("All Priority");

  const [project, setProject] =
    useState("All Projects");

  const [viewMode, setViewMode] =
    useState<TaskViewMode>("list");

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const handleCreateTask = (
    task: Task,
  ) => {
    setTasks((current) => [
      task,
      ...current,
    ]);

    setDialogOpen(false);
  };

  return (
    <main className="space-y-6 p-6">
      <TaskHeader
        title="Tasks"
        description="Create, assign and track work across your organization."
      />

      <TaskToolbar
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        priority={priority}
        onPriorityChange={setPriority}
        project={project}
        onProjectChange={setProject}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onCreateTask={() =>
          setDialogOpen(true)
        }
      />

      <TaskTable
        tasks={tasks}
        setTasks={setTasks}
        viewMode={viewMode}
        search={search}
        status={status}
        priority={priority}
        project={project}
      />

      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreateTask={handleCreateTask}
      />
    </main>
  );
}