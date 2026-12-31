"use client";

import { useMemo, useState } from "react";

import {
  CalendarDays,
  CheckSquare,
  Clock3,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Repeat,
  Trash2,
  User,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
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
import { Input } from "@/components/ui/input";

import type { Task, TaskStatus } from "../types/task";
import { TaskStatusBadge } from "./task-status-badge";
import type { TaskViewMode } from "./task-toolbar";

interface TaskTableProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  viewMode: TaskViewMode;
  search: string;
  status: string;
  priority: string;
  project: string;
  onEditTask: (task: Task) => void;
}

function TaskActions({
  task,
  onView,
  onEdit,
  onComplete,
  onDelete,
  onAddSubtask,
}: {
  task: Task;
  onView: () => void;
  onEdit: () => void;
  onComplete: () => void;
  onDelete: () => void;
  onAddSubtask: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Actions for ${task.title}`}
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        }
      />

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={onView}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>

        <DropdownMenuItem onClick={onEdit}>
          <Pencil className="mr-2 h-4 w-4" />
          Edit Task
        </DropdownMenuItem>

        <DropdownMenuItem onClick={onComplete}>
          <CheckSquare className="mr-2 h-4 w-4" />
          {task.status === "Completed"
            ? "Reopen Task"
            : "Mark as Completed"}
        </DropdownMenuItem>

        <DropdownMenuItem onClick={onAddSubtask}>
          <Plus className="mr-2 h-4 w-4" />
          Add Subtask
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={onDelete}
          className="text-destructive focus:text-destructive"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete Task
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function TaskProgress({ task }: { task: Task }) {
  const completedChecklist = task.checklist.filter(
    (item) => item.completed,
  ).length;

  const checklistTotal = task.checklist.length;

  const completedSubtasks = task.subtasks.filter(
    (item) => item.completed,
  ).length;

  const subtaskTotal = task.subtasks.length;

  const dependencyTotal = task.dependencies.length;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Clock3 className="h-3.5 w-3.5" />
        {task.actualHours}h / {task.estimatedHours}h
      </div>

      {checklistTotal > 0 && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CheckSquare className="h-3.5 w-3.5" />
          {completedChecklist}/{checklistTotal} checklist
        </div>
      )}

      {subtaskTotal > 0 && (
        <div className="text-xs text-muted-foreground">
          {completedSubtasks}/{subtaskTotal} subtasks
        </div>
      )}

      {dependencyTotal > 0 && (
        <div className="text-xs text-muted-foreground">
          {dependencyTotal}{" "}
          {dependencyTotal === 1
            ? "dependency"
            : "dependencies"}
        </div>
      )}

      {task.recurrence.type !== "None" && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Repeat className="h-3.5 w-3.5" />
          {task.recurrence.interval > 1
            ? `Every ${task.recurrence.interval} `
            : ""}
          {task.recurrence.type.toLowerCase()}
          {task.recurrence.interval > 1 ? "s" : ""}
        </div>
      )}

      {task.watchers.length > 0 && (
        <div className="text-xs text-muted-foreground">
          {task.watchers.length}{" "}
          {task.watchers.length === 1
            ? "watcher"
            : "watchers"}
        </div>
      )}
    </div>
  );
}

export function TaskTable({
  tasks,
  setTasks,
  viewMode,
  search,
  status,
  priority,
  project,
  onEditTask,
}: TaskTableProps) {
  const [selectedTask, setSelectedTask] =
    useState<Task | null>(null);

  const [detailsOpen, setDetailsOpen] =
    useState(false);

  const [subtaskOpen, setSubtaskOpen] =
    useState(false);

  const [subtaskTitle, setSubtaskTitle] =
    useState("");

  const filteredTasks = useMemo(() => {
    const normalizedSearch =
      search.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch =
        !normalizedSearch ||
        task.title
          .toLowerCase()
          .includes(normalizedSearch) ||
        task.assignee
          .toLowerCase()
          .includes(normalizedSearch) ||
        task.project
          .toLowerCase()
          .includes(normalizedSearch) ||
        task.labels.some((label) =>
          label
            .toLowerCase()
            .includes(normalizedSearch),
        );

      const matchesStatus =
        status === "All Status" ||
        task.status === status;

      const matchesPriority =
        priority === "All Priority" ||
        task.priority === priority;

      const matchesProject =
        project === "All Projects" ||
        task.project === project;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesProject
      );
    });
  }, [
    tasks,
    search,
    status,
    priority,
    project,
  ]);

  const handleView = (task: Task) => {
    setSelectedTask(task);
    setDetailsOpen(true);
  };

  const handleEdit = (task: Task) => {
    setDetailsOpen(false);
    onEditTask(task);
  };

  const handleComplete = (task: Task) => {
    const nextStatus: TaskStatus =
      task.status === "Completed"
        ? "Todo"
        : "Completed";

    setTasks((current) =>
      current.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status: nextStatus,
            }
          : item,
      ),
    );

    setSelectedTask((current) =>
      current?.id === task.id
        ? {
            ...current,
            status: nextStatus,
          }
        : current,
    );
  };

  const handleDelete = (task: Task) => {
    const confirmed = window.confirm(
      `Delete "${task.title}"?\n\nThis action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setTasks((current) =>
      current.filter(
        (item) => item.id !== task.id,
      ),
    );

    if (selectedTask?.id === task.id) {
      setSelectedTask(null);
      setDetailsOpen(false);
    }
  };

  const handleAddSubtask = (task: Task) => {
    setSelectedTask(task);
    setSubtaskTitle("");
    setSubtaskOpen(true);
  };

  const handleSaveSubtask = () => {
    if (
      !selectedTask ||
      !subtaskTitle.trim()
    ) {
      return;
    }

    const newSubtask = {
      id: `${selectedTask.id}-sub-${Date.now()}`,
      title: subtaskTitle.trim(),
      completed: false,
    };

    setTasks((current) =>
      current.map((task) =>
        task.id === selectedTask.id
          ? {
              ...task,
              subtasks: [
                ...task.subtasks,
                newSubtask,
              ],
            }
          : task,
      ),
    );

    setSelectedTask((current) =>
      current?.id === selectedTask.id
        ? {
            ...current,
            subtasks: [
              ...current.subtasks,
              newSubtask,
            ],
          }
        : current,
    );

    setSubtaskTitle("");
    setSubtaskOpen(false);
  };

  const toggleChecklistItem = (
    taskId: string,
    itemId: string,
  ) => {
    const toggleList = (task: Task) => ({
      ...task,
      checklist: task.checklist.map((item) =>
        item.id === itemId
          ? { ...item, completed: !item.completed }
          : item,
      ),
    });

    setTasks((current) =>
      current.map((task) => (task.id === taskId ? toggleList(task) : task)),
    );
    setSelectedTask((current) =>
      current?.id === taskId ? toggleList(current) : current,
    );
  };

  const toggleSubtaskItem = (
    taskId: string,
    subtaskId: string,
  ) => {
    const toggleList = (task: Task) => ({
      ...task,
      subtasks: task.subtasks.map((item) =>
        item.id === subtaskId
          ? { ...item, completed: !item.completed }
          : item,
      ),
    });

    setTasks((current) =>
      current.map((task) => (task.id === taskId ? toggleList(task) : task)),
    );
    setSelectedTask((current) =>
      current?.id === taskId ? toggleList(current) : current,
    );
  };

  const getDependencyTask = (
    dependencyId: string,
  ) => {
    return tasks.find(
      (task) => task.id === dependencyId,
    );
  };

  return (
    <>
      {viewMode === "list" ? (
        <Card>
          <CardHeader>
            <CardTitle>Tasks</CardTitle>

            <p className="text-sm text-muted-foreground">
              {filteredTasks.length} task
              {filteredTasks.length === 1
                ? ""
                : "s"}
            </p>
          </CardHeader>

          <CardContent className="overflow-x-auto p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredTasks.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="h-32 text-center text-muted-foreground"
                    >
                      No tasks found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>
                        <div className="min-w-55">
                          <div className="font-medium">
                            {task.title}
                          </div>

                          <div className="mt-1 flex flex-wrap gap-1">
                            {task.labels.map(
                              (label) => (
                                <Badge
                                  key={`${task.id}-${label}`}
                                  variant="secondary"
                                  className="text-[10px]"
                                >
                                  {label}
                                </Badge>
                              ),
                            )}
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <User className="h-4 w-4 text-muted-foreground" />
                          {task.assignee}
                        </div>
                      </TableCell>

                      <TableCell>
                        {task.project}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <CalendarDays className="h-4 w-4 text-muted-foreground" />
                          {task.dueDate}
                        </div>
                      </TableCell>

                      <TableCell>
                        <TaskProgress task={task} />
                      </TableCell>

                      <TableCell>
                        <TaskStatusBadge
                          status={task.status}
                          priority={task.priority}
                        />
                      </TableCell>

                      <TableCell className="text-right">
                        <TaskActions
                          task={task}
                          onView={() =>
                            handleView(task)
                          }
                          onEdit={() =>
                            handleEdit(task)
                          }
                          onComplete={() =>
                            handleComplete(task)
                          }
                          onDelete={() =>
                            handleDelete(task)
                          }
                          onAddSubtask={() =>
                            handleAddSubtask(task)
                          }
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto">
          <div className="grid min-w-225 grid-cols-3 gap-4">
            {(
              [
                "Todo",
                "In Progress",
                "Completed",
              ] as TaskStatus[]
            ).map((column) => {
              const columnTasks =
                filteredTasks.filter(
                  (task) =>
                    task.status === column,
                );

              return (
                <div
                  key={column}
                  className="min-h-80 rounded-xl bg-muted/40 p-3"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold">
                      {column}
                    </h3>

                    <Badge variant="secondary">
                      {columnTasks.length}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    {columnTasks.length ===
                    0 ? (
                      <div className="rounded-lg border border-dashed p-6 text-center text-xs text-muted-foreground">
                        No tasks
                      </div>
                    ) : (
                      columnTasks.map((task) => (
                        <div
                          key={task.id}
                          className="rounded-xl border bg-card p-4 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="font-medium">
                                {task.title}
                              </h3>

                              <p className="mt-1 text-sm text-muted-foreground">
                                {task.description}
                              </p>
                            </div>

                            <TaskActions
                              task={task}
                              onView={() =>
                                handleView(task)
                              }
                              onEdit={() =>
                                handleEdit(task)
                              }
                              onComplete={() =>
                                handleComplete(task)
                              }
                              onDelete={() =>
                                handleDelete(task)
                              }
                              onAddSubtask={() =>
                                handleAddSubtask(
                                  task,
                                )
                              }
                            />
                          </div>

                          <div className="mt-3 flex flex-wrap gap-1">
                            {task.labels.map(
                              (label) => (
                                <Badge
                                  key={`${task.id}-${label}`}
                                  variant="secondary"
                                  className="text-[10px]"
                                >
                                  {label}
                                </Badge>
                              ),
                            )}
                          </div>

                          <div className="mt-4 space-y-2 text-sm">
                            <div className="flex justify-between gap-4">
                              <span className="text-muted-foreground">
                                Assignee
                              </span>

                              <span className="text-right">
                                {task.assignee}
                              </span>
                            </div>

                            <div className="flex justify-between gap-4">
                              <span className="text-muted-foreground">
                                Due
                              </span>

                              <span className="text-right">
                                {task.dueDate}
                              </span>
                            </div>

                            <div className="flex justify-between gap-4">
                              <span className="text-muted-foreground">
                                Hours
                              </span>

                              <span className="text-right">
                                {task.actualHours}h /{" "}
                                {task.estimatedHours}h
                              </span>
                            </div>

                            {task.dependencies.length >
                              0 && (
                              <div className="flex justify-between gap-4">
                                <span className="text-muted-foreground">
                                  Dependencies
                                </span>

                                <span className="text-right">
                                  {
                                    task
                                      .dependencies
                                      .length
                                  }
                                </span>
                              </div>
                            )}

                            {task.watchers.length >
                              0 && (
                              <div className="flex justify-between gap-4">
                                <span className="text-muted-foreground">
                                  Watchers
                                </span>

                                <span className="text-right">
                                  {
                                    task
                                      .watchers
                                      .length
                                  }
                                </span>
                              </div>
                            )}

                            {task.recurrence.type !==
                              "None" && (
                              <div className="flex justify-between gap-4">
                                <span className="text-muted-foreground">
                                  Recurrence
                                </span>

                                <span className="text-right">
                                  {task
                                    .recurrence
                                    .interval > 1
                                    ? `Every ${task.recurrence.interval} `
                                    : ""}
                                  {task.recurrence.type.toLowerCase()}
                                  {task
                                    .recurrence
                                    .interval > 1
                                    ? "s"
                                    : ""}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="mt-4 border-t pt-3">
                            <TaskStatusBadge
                              status={task.status}
                              priority={task.priority}
                            />
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* View Details */}
      <Dialog
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          {selectedTask && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {selectedTask.title}
                </DialogTitle>

                <DialogDescription>
                  Task details, progress and configuration.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <p className="text-sm text-muted-foreground">
                  {selectedTask.description}
                </p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">
                      Assignee
                    </p>

                    <p className="font-medium">
                      {selectedTask.assignee}
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Project
                    </p>

                    <p className="font-medium">
                      {selectedTask.project}
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Due Date
                    </p>

                    <p className="font-medium">
                      {selectedTask.dueDate}
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Hours
                    </p>

                    <p className="font-medium">
                      {selectedTask.actualHours}h /{" "}
                      {selectedTask.estimatedHours}h
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Status
                    </p>

                    <div className="mt-1">
                      <TaskStatusBadge
                        status={
                          selectedTask.status
                        }
                        priority={
                          selectedTask.priority
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Labels
                    </p>

                    {selectedTask.labels.length ===
                    0 ? (
                      <p className="mt-1 text-sm text-muted-foreground">
                        None
                      </p>
                    ) : (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {selectedTask.labels.map(
                          (label) => (
                            <Badge
                              key={`${selectedTask.id}-${label}`}
                              variant="secondary"
                              className="text-xs"
                            >
                              {label}
                            </Badge>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <section className="space-y-3">
                  <div>
                    <p className="font-medium">
                      Checklist
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Progress checklist for this task.
                    </p>
                  </div>

                  {selectedTask.checklist.length ===
                  0 ? (
                    <p className="text-sm text-muted-foreground">
                      No checklist items.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {selectedTask.checklist.map(
                        (item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              toggleChecklistItem(
                                selectedTask.id,
                                item.id,
                              )
                            }
                            aria-pressed={item.completed}
                            className="flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-sm transition-colors hover:bg-muted/60"
                          >
                            <CheckSquare
                              className={
                                item.completed
                                  ? "h-4 w-4 text-primary"
                                  : "h-4 w-4 text-muted-foreground"
                              }
                            />

                            <span
                              className={
                                item.completed
                                  ? "line-through text-muted-foreground"
                                  : ""
                              }
                            >
                              {item.title}
                            </span>
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </section>

                <section className="space-y-3">
                  <div>
                    <p className="font-medium">
                      Subtasks
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Smaller units of work associated with this task.
                    </p>
                  </div>

                  {selectedTask.subtasks.length ===
                  0 ? (
                    <p className="text-sm text-muted-foreground">
                      No subtasks.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {selectedTask.subtasks.map(
                        (item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              toggleSubtaskItem(
                                selectedTask.id,
                                item.id,
                              )
                            }
                            aria-pressed={item.completed}
                            className="flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-sm transition-colors hover:bg-muted/60"
                          >
                            <CheckSquare
                              className={
                                item.completed
                                  ? "h-4 w-4 text-primary"
                                  : "h-4 w-4 text-muted-foreground"
                              }
                            />

                            <span
                              className={
                                item.completed
                                  ? "line-through text-muted-foreground"
                                  : ""
                              }
                            >
                              {item.title}
                            </span>
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </section>

                <section className="space-y-3">
                  <div>
                    <p className="font-medium">
                      Dependencies
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Tasks that should be completed before this task proceeds.
                    </p>
                  </div>

                  {selectedTask.dependencies.length ===
                  0 ? (
                    <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                      No dependencies.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {selectedTask.dependencies.map(
                        (dependencyId) => {
                          const dependency =
                            getDependencyTask(
                              dependencyId,
                            );

                          if (!dependency) {
                            return (
                              <div
                                key={
                                  dependencyId
                                }
                                className="rounded-lg border p-3"
                              >
                                <p className="text-sm text-muted-foreground">
                                  Dependency unavailable
                                </p>
                              </div>
                            );
                          }

                          return (
                            <div
                              key={
                                dependencyId
                              }
                              className="rounded-lg border p-3"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="text-sm font-medium">
                                    {
                                      dependency.title
                                    }
                                  </p>

                                  <p className="mt-1 text-xs text-muted-foreground">
                                    {
                                      dependency.project
                                    }{" "}
                                    ·{" "}
                                    {
                                      dependency.status
                                    }
                                  </p>
                                </div>

                                <Badge
                                  variant="secondary"
                                  className="shrink-0"
                                >
                                  {
                                    dependency.status
                                  }
                                </Badge>
                              </div>
                            </div>
                          );
                        },
                      )}
                    </div>
                  )}
                </section>

                <section className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Repeat className="h-4 w-4 text-primary" />

                    <p className="font-medium">
                      Recurrence
                    </p>
                  </div>

                  {selectedTask.recurrence.type ===
                  "None" ? (
                    <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                      This task does not repeat.
                    </div>
                  ) : (
                    <div className="rounded-lg border p-4">
                      <p className="text-sm font-medium">
                        Every{" "}
                        {
                          selectedTask
                            .recurrence
                            .interval
                        }{" "}
                        {selectedTask.recurrence.type.toLowerCase()}
                        {selectedTask.recurrence.interval >
                        1
                          ? "s"
                          : ""}
                      </p>

                      {selectedTask.recurrence
                        .endDate && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          Ends on{" "}
                          {
                            selectedTask
                              .recurrence
                              .endDate
                          }
                        </p>
                      )}
                    </div>
                  )}
                </section>

                <section className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />

                    <p className="font-medium">
                      Watchers
                    </p>
                  </div>

                  {selectedTask.watchers.length ===
                  0 ? (
                    <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                      No watchers assigned.
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {selectedTask.watchers.map(
                        (watcher) => (
                          <Badge
                            key={`${selectedTask.id}-${watcher}`}
                            variant="secondary"
                            className="gap-1"
                          >
                            <User className="h-3 w-3" />
                            {watcher}
                          </Badge>
                        ),
                      )}
                    </div>
                  )}
                </section>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setDetailsOpen(false)
                  }
                >
                  Close
                </Button>

                <Button
                  type="button"
                  onClick={() =>
                    handleEdit(
                      selectedTask,
                    )
                  }
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Task
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Subtask */}
      <Dialog
        open={subtaskOpen}
        onOpenChange={setSubtaskOpen}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              Add Subtask
            </DialogTitle>

            <DialogDescription>
              Add a smaller piece of work to this task.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Input
              value={subtaskTitle}
              onChange={(event) =>
                setSubtaskTitle(
                  event.target.value,
                )
              }
              placeholder="e.g. Create employee API"
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleSaveSubtask();
                }
              }}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                setSubtaskOpen(false)
              }
            >
              Cancel
            </Button>

            <Button
              type="button"
              onClick={
                handleSaveSubtask
              }
              disabled={
                !subtaskTitle.trim()
              }
            >
              Add Subtask
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}