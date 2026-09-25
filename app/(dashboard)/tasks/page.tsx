"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  TaskDialog,
  TaskHeader,
  TaskTable,
  TaskToolbar,
} from "./components";

import type { TaskViewMode } from "./components";

import {
  tasks as initialTasks,
} from "./constants/tasks";

import type { Task } from "./types/task";

export default function TasksPage() {
  const [tasks, setTasks] =
    useState<Task[]>(
      initialTasks,
    );

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("All Status");

  const [priority, setPriority] =
    useState("All Priority");

  const [project, setProject] =
    useState("All Projects");

  const [viewMode, setViewMode] =
    useState<TaskViewMode>(
      "list",
    );

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [editingTask, setEditingTask] =
    useState<Task | null>(
      null,
    );

  const handleCreateTask = (
    task: Task,
  ) => {
    setTasks((current) => [
      task,
      ...current,
    ]);

    setDialogOpen(false);
  };

  const handleEditTask = (
    task: Task,
  ) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleSaveTask = (
    updatedTask: Task,
  ) => {
    setTasks((current) => {
      const exists =
        current.some(
          (item) =>
            item.id ===
            updatedTask.id,
        );

      if (!exists) {
        return [
          updatedTask,
          ...current,
        ];
      }

      return current.map(
        (item) =>
          item.id ===
          updatedTask.id
            ? updatedTask
            : item,
      );
    });

    setEditingTask(null);
    setDialogOpen(false);
  };

  const handleOpenCreate = () => {
    setEditingTask(null);
    setDialogOpen(true);
  };

  const availableTasks = useMemo(
    () => tasks,
    [tasks],
  );

  return (
    <main className="space-y-6 p-6">
      <TaskHeader
        title="Tasks"
        description="Create, assign and track work across your organization."
      />

      <TaskToolbar
        search={search}
        onSearchChange={
          setSearch
        }
        status={status}
        onStatusChange={
          setStatus
        }
        priority={priority}
        onPriorityChange={
          setPriority
        }
        project={project}
        onProjectChange={
          setProject
        }
        viewMode={viewMode}
        onViewModeChange={
          setViewMode
        }
        onCreateTask={
          handleOpenCreate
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
        onEditTask={
          handleEditTask
        }
      />

      <TaskDialog
        open={dialogOpen}
        onOpenChange={(
          open,
        ) => {
          setDialogOpen(open);

          if (!open) {
            setEditingTask(null);
          }
        }}
        task={editingTask}
        existingTasks={
          availableTasks
        }
        onCreateTask={
          handleCreateTask
        }
        onSaveTask={
          handleSaveTask
        }
      />
    </main>
  );
}