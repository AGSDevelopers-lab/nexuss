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
  Trash2,
  User,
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


import type {
  Task,
  TaskStatus,
} from "../types/task";

import { TaskStatusBadge } from "./task-status-badge";

import type { TaskViewMode } from "./task-toolbar";

interface TaskTableProps {
  tasks: Task[];
  setTasks: React.Dispatch<
    React.SetStateAction<Task[]>
  >;

  viewMode: TaskViewMode;
  search: string;
  status: string;
  priority: string;
  project: string;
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
            variant="ghost"
            size="icon"
            aria-label="Task actions"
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

function TaskProgress({
  task,
}: {
  task: Task;
}) {
  const completedChecklist =
    task.checklist.filter(
      (item) => item.completed,
    ).length;

  const checklistTotal =
    task.checklist.length;

  const completedSubtasks =
    task.subtasks.filter(
      (item) => item.completed,
    ).length;

  const subtaskTotal =
    task.subtasks.length;

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Clock3 className="h-3.5 w-3.5" />

        {task.actualHours}h /{" "}
        {task.estimatedHours}h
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
}: TaskTableProps) {
  const [selectedTask, setSelectedTask] =
    useState<Task | null>(null);

  const [detailsOpen, setDetailsOpen] =
    useState(false);

  const [editOpen, setEditOpen] =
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
    setSelectedTask(task);
    setEditOpen(true);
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
  };

  const handleDelete = (task: Task) => {
    const confirmed =
      window.confirm(
        `Delete "${task.title}"?`,
      );

    if (!confirmed) {
      return;
    }

    setTasks((current) =>
      current.filter(
        (item) => item.id !== task.id,
      ),
    );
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

    setSubtaskTitle("");
    setSubtaskOpen(false);
  };

  const handleSaveEdit = () => {
    if (!selectedTask) {
      return;
    }

    setTasks((current) =>
      current.map((task) =>
        task.id === selectedTask.id
          ? selectedTask
          : task,
      ),
    );

    setEditOpen(false);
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
                  filteredTasks.map(
                    (task) => (
                      <TableRow
                        key={task.id}
                      >
                        <TableCell>
                          <div className="min-w-55">
                            <div className="font-medium">
                              {task.title}
                            </div>

                            <div className="mt-1 flex flex-wrap gap-1">
                              {task.labels.map(
                                (label) => (
                                  <Badge
                                    key={
                                      label
                                    }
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
                          <TaskProgress
                            task={task}
                          />
                        </TableCell>

                        <TableCell>
                          <TaskStatusBadge
                            status={
                              task.status
                            }
                            priority={
                              task.priority
                            }
                          />
                        </TableCell>

                        <TableCell className="text-right">
                          <TaskActions
                            task={task}
                            onView={() =>
                              handleView(
                                task,
                              )
                            }
                            onEdit={() =>
                              handleEdit(
                                task,
                              )
                            }
                            onComplete={() =>
                              handleComplete(
                                task,
                              )
                            }
                            onDelete={() =>
                              handleDelete(
                                task,
                              )
                            }
                            onAddSubtask={() =>
                              handleAddSubtask(
                                task,
                              )
                            }
                          />
                        </TableCell>
                      </TableRow>
                    ),
                  )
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
                    task.status ===
                    column,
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
                      {
                        columnTasks.length
                      }
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    {columnTasks.length ===
                    0 ? (
                      <div className="rounded-lg border border-dashed p-6 text-center text-xs text-muted-foreground">
                        No tasks
                      </div>
                    ) : (
                      columnTasks.map(
                        (task) => (
                          <div
                            key={task.id}
                            className="rounded-xl border bg-card p-4 shadow-sm"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="font-medium">
                                  {
                                    task.title
                                  }
                                </h3>

                                <p className="mt-1 text-sm text-muted-foreground">
                                  {
                                    task.description
                                  }
                                </p>
                              </div>

                              <TaskActions
                                task={task}
                                onView={() =>
                                  handleView(
                                    task,
                                  )
                                }
                                onEdit={() =>
                                  handleEdit(
                                    task,
                                  )
                                }
                                onComplete={() =>
                                  handleComplete(
                                    task,
                                  )
                                }
                                onDelete={() =>
                                  handleDelete(
                                    task,
                                  )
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
                                    key={
                                      label
                                    }
                                    variant="secondary"
                                    className="text-[10px]"
                                  >
                                    {label}
                                  </Badge>
                                ),
                              )}
                            </div>

                            <div className="mt-4 space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Assignee
                                </span>

                                <span>
                                  {
                                    task.assignee
                                  }
                                </span>
                              </div>

                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Due
                                </span>

                                <span>
                                  {
                                    task.dueDate
                                  }
                                </span>
                              </div>

                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Hours
                                </span>

                                <span>
                                  {
                                    task.actualHours
                                  }
                                  h /{" "}
                                  {
                                    task.estimatedHours
                                  }
                                  h
                                </span>
                              </div>
                            </div>

                            <div className="mt-4 border-t pt-3">
                              <TaskStatusBadge
                                status={
                                  task.status
                                }
                                priority={
                                  task.priority
                                }
                              />
                            </div>
                          </div>
                        ),
                      )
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
        <DialogContent className="sm:max-w-xl">
          {selectedTask && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {selectedTask.title}
                </DialogTitle>

                <DialogDescription>
                  Task details and progress.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5">
                <p className="text-sm text-muted-foreground">
                  {
                    selectedTask.description
                  }
                </p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">
                      Assignee
                    </p>

                    <p className="font-medium">
                      {
                        selectedTask.assignee
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Project
                    </p>

                    <p className="font-medium">
                      {
                        selectedTask.project
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Due Date
                    </p>

                    <p className="font-medium">
                      {
                        selectedTask.dueDate
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Hours
                    </p>

                    <p className="font-medium">
                      {
                        selectedTask.actualHours
                      }
                      h /{" "}
                      {
                        selectedTask.estimatedHours
                      }
                      h
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium">
                    Checklist
                  </p>

                  <div className="space-y-2">
                    {selectedTask.checklist.length ===
                    0 ? (
                      <p className="text-sm text-muted-foreground">
                        No checklist items.
                      </p>
                    ) : (
                      selectedTask.checklist.map(
                        (item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-2 text-sm"
                          >
                            <CheckSquare
                              className={
                                item.completed
                                  ? "h-4 w-4"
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
                          </div>
                        ),
                      )
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium">
                    Subtasks
                  </p>

                  <div className="space-y-2">
                    {selectedTask.subtasks.length ===
                    0 ? (
                      <p className="text-sm text-muted-foreground">
                        No subtasks.
                      </p>
                    ) : (
                      selectedTask.subtasks.map(
                        (item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-2 text-sm"
                          >
                            <CheckSquare className="h-4 w-4 text-muted-foreground" />

                            <span>
                              {item.title}
                            </span>
                          </div>
                        ),
                      )
                    )}
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() =>
                    setDetailsOpen(false)
                  }
                >
                  Close
                </Button>

                <Button
                  onClick={() => {
                    setDetailsOpen(false);
                    handleEdit(
                      selectedTask,
                    );
                  }}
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
                if (
                  event.key === "Enter"
                ) {
                  handleSaveSubtask();
                }
              }}
            />
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() =>
                setSubtaskOpen(false)
              }
            >
              Cancel
            </Button>

            <Button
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

      {/* Edit Task */}
      <Dialog
        open={editOpen}
        onOpenChange={setEditOpen}
      >
        <DialogContent className="sm:max-w-lg">
          {selectedTask && (
            <>
              <DialogHeader>
                <DialogTitle>
                  Edit Task
                </DialogTitle>

                <DialogDescription>
                  Update the task information.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Task Name
                  </label>

                  <Input
                    value={
                      selectedTask.title
                    }
                    onChange={(event) =>
                      setSelectedTask({
                        ...selectedTask,
                        title:
                          event.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Description
                  </label>

                  <Input
                    value={
                      selectedTask.description
                    }
                    onChange={(event) =>
                      setSelectedTask({
                        ...selectedTask,
                        description:
                          event.target.value,
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Assignee
                    </label>

                    <Input
                      value={
                        selectedTask.assignee
                      }
                      onChange={(event) =>
                        setSelectedTask({
                          ...selectedTask,
                          assignee:
                            event.target
                              .value,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Due Date
                    </label>

                    <Input
                      value={
                        selectedTask.dueDate
                      }
                      onChange={(event) =>
                        setSelectedTask({
                          ...selectedTask,
                          dueDate:
                            event.target
                              .value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() =>
                    setEditOpen(false)
                  }
                >
                  Cancel
                </Button>

                <Button
                  onClick={
                    handleSaveEdit
                  }
                >
                  Save Changes
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}