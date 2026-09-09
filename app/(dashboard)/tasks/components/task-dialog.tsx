"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  Plus,
  Repeat,
  Users,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  taskAssignees,
  taskProjects,
  taskWatchers,
} from "../constants/task-options";

import type {
  Task,
  TaskPriority,
  TaskRecurrenceType,
} from "../types/task";

interface TaskDialogProps {
  open?: boolean;

  onOpenChange?: (
    open: boolean,
  ) => void;

  task?: Task | null;

  existingTasks?: Task[];

  onSaveTask?: (
    task: Task,
  ) => void;

  onCreateTask?: (
    task: Task,
  ) => void;
}

export function TaskDialog({
  open: controlledOpen,
  onOpenChange,
  task,
  existingTasks = [],
  onSaveTask,
  onCreateTask,
}: TaskDialogProps) {
  const [
    internalOpen,
    setInternalOpen,
  ] = useState(false);

  const isEditing =
    Boolean(task);

  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const [
    assignee,
    setAssignee,
  ] = useState("");

  const [
    project,
    setProject,
  ] = useState("");

  const [
    priority,
    setPriority,
  ] = useState<TaskPriority>("Medium");

  const [dueDate, setDueDate] =
    useState("");

  const [
    estimatedHours,
    setEstimatedHours,
  ] = useState("");

  const [labels, setLabels] =
    useState<string[]>([]);

  const [
    dependencies,
    setDependencies,
  ] = useState<string[]>([]);

  const [
    recurrenceType,
    setRecurrenceType,
  ] =
    useState<TaskRecurrenceType>(
      "None",
    );

  const [
    recurrenceInterval,
    setRecurrenceInterval,
  ] = useState("1");

  const [
    recurrenceEndDate,
    setRecurrenceEndDate,
  ] = useState("");

  const [watchers, setWatchers] =
    useState<string[]>([]);

  const open =
    controlledOpen ?? internalOpen;

  useEffect(() => {
    if (!open) {
      return;
    }

    if (task) {
      setTitle(task.title);
      setDescription(
        task.description,
      );
      setAssignee(task.assignee);
      setProject(task.project);
      setPriority(task.priority);
      setDueDate(task.dueDate);
      setEstimatedHours(
        String(task.estimatedHours),
      );
      setLabels([
        ...task.labels,
      ]);

      setDependencies([
        ...(task.dependencies ?? []),
      ]);

      setRecurrenceType(
        task.recurrence?.type ??
          "None",
      );

      setRecurrenceInterval(
        String(
          task.recurrence?.interval ??
            1,
        ),
      );

      setRecurrenceEndDate(
        task.recurrence?.endDate ??
          "",
      );

      setWatchers([
        ...(task.watchers ?? []),
      ]);

      return;
    }

    resetForm();
  }, [
    task,
    open,
  ]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setAssignee("");
    setProject("");
    setPriority("Medium");
    setDueDate("");
    setEstimatedHours("");
    setLabels([]);
    setDependencies([]);
    setRecurrenceType("None");
    setRecurrenceInterval("1");
    setRecurrenceEndDate("");
    setWatchers([]);
  };

  const handleOpenChange = (
    value: boolean,
  ) => {
    setInternalOpen(value);
    onOpenChange?.(value);

    if (!value) {
      resetForm();
    }
  };

  const addLabel = () => {
    const label =
      window.prompt(
        "Enter task label",
      );

    const normalized =
      label?.trim();

    if (
      normalized &&
      !labels.includes(normalized)
    ) {
      setLabels((current) => [
        ...current,
        normalized,
      ]);
    }
  };

  const removeLabel = (
    label: string,
  ) => {
    setLabels((current) =>
      current.filter(
        (item) => item !== label,
      ),
    );
  };

  const toggleDependency = (
    taskId: string,
  ) => {
    setDependencies((current) =>
      current.includes(taskId)
        ? current.filter(
            (id) => id !== taskId,
          )
        : [
            ...current,
            taskId,
          ],
    );
  };

  const toggleWatcher = (
    watcher: string,
  ) => {
    setWatchers((current) =>
      current.includes(watcher)
        ? current.filter(
            (item) =>
              item !== watcher,
          )
        : [
            ...current,
            watcher,
          ],
    );
  };

  const handleSave = () => {
    if (
      !title.trim() ||
      !assignee ||
      !project ||
      !dueDate
    ) {
      window.alert(
        "Please fill in Task Name, Assignee, Project and Due Date.",
      );

      return;
    }

    const parsedInterval =
      Math.max(
        1,
        Number(
          recurrenceInterval,
        ) || 1,
      );

    const recurrence =
      recurrenceType === "None"
        ? {
            type: "None" as const,
            interval: 1,
          }
        : {
            type: recurrenceType,
            interval:
              parsedInterval,
            ...(recurrenceEndDate
              ? {
                  endDate:
                    recurrenceEndDate,
                }
              : {}),
          };

    const savedTask: Task = {
      id:
        task?.id ??
        `task-${Date.now()}`,

      title: title.trim(),

      description:
        description.trim() ||
        "No description provided.",

      assignee,

      project,

      dueDate,

      priority,

      status:
        task?.status ?? "Todo",

      estimatedHours:
        Number(
          estimatedHours,
        ) || 0,

      actualHours:
        task?.actualHours ?? 0,

      labels,

      checklist:
        task?.checklist ?? [],

      subtasks:
        task?.subtasks ?? [],

      dependencies,

      recurrence,

      watchers,
    };

    if (isEditing) {
      onSaveTask?.(savedTask);
    } else {
      onCreateTask?.(
        savedTask,
      );
      onSaveTask?.(
        savedTask,
      );
    }

    handleOpenChange(false);
  };

  const selectableDependencies =
    existingTasks.filter(
      (item) =>
        item.id !== task?.id,
    );

  return (
    <Dialog
      open={open}
      onOpenChange={
        handleOpenChange
      }
    >
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? "Edit Task"
              : "Create Task"}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? "Update task information, dependencies, recurrence and watchers."
              : "Create, assign and configure a new task."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <section className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="task-name">
                Task Name *
              </Label>

              <Input
                id="task-name"
                value={title}
                onChange={(event) =>
                  setTitle(
                    event.target.value,
                  )
                }
                placeholder="Employee Onboarding"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="task-description">
                Description
              </Label>

              <Textarea
                id="task-description"
                value={description}
                onChange={(event) =>
                  setDescription(
                    event.target.value,
                  )
                }
                placeholder="Describe what needs to be completed..."
                className="min-h-24"
              />
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>
                Assignee *
              </Label>

              <Select
                value={assignee}
                onValueChange={(value) =>
                  setAssignee(
                    value ?? "",
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select employee" />
                </SelectTrigger>

                <SelectContent>
                  {taskAssignees.map(
                    (item) => (
                      <SelectItem
                        key={item}
                        value={item}
                      >
                        {item}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>
                Project *
              </Label>

              <Select
                value={project}
                onValueChange={(value) =>
                  setProject(
                    value ?? "",
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>

                <SelectContent>
                  {taskProjects.map(
                    (item) => (
                      <SelectItem
                        key={item}
                        value={item}
                      >
                        {item}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>
                Priority
              </Label>

              <Select
                value={priority}
                onValueChange={(value) =>
                  setPriority(
                    value as TaskPriority,
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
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

            <div className="space-y-2">
              <Label>
                Due Date *
              </Label>

              <Input
                type="date"
                value={dueDate}
                onChange={(event) =>
                  setDueDate(
                    event.target.value,
                  )
                }
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>
                Estimated Hours
              </Label>

              <Input
                type="number"
                min="0"
                step="0.5"
                value={
                  estimatedHours
                }
                onChange={(event) =>
                  setEstimatedHours(
                    event.target.value,
                  )
                }
                placeholder="8"
              />
            </div>
          </section>

          <section className="space-y-3">
            <Label>
              Task Labels
            </Label>

            <div className="flex flex-wrap gap-2">
              {labels.map(
                (label) => (
                  <Badge
                    key={label}
                    variant="secondary"
                    className="gap-1"
                  >
                    {label}

                    <button
                      type="button"
                      onClick={() =>
                        removeLabel(
                          label,
                        )
                      }
                      className="rounded-full hover:bg-muted"
                      aria-label={`Remove ${label}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ),
              )}

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addLabel}
              >
                <Plus className="mr-1 h-3 w-3" />
                Add Label
              </Button>
            </div>
          </section>

          <section className="space-y-3 rounded-xl border p-4">
            <div>
              <div className="flex items-center gap-2">
                <Repeat className="h-4 w-4 text-primary" />

                <Label>
                  Recurring Task
                </Label>
              </div>

              <p className="mt-1 text-xs text-muted-foreground">
                Automatically repeat this task according to a schedule.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>
                  Repeat
                </Label>

                <Select
                  value={
                    recurrenceType
                  }
                  onValueChange={(
                    value,
                  ) =>
                    setRecurrenceType(
                      value as TaskRecurrenceType,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="None">
                      Does not repeat
                    </SelectItem>

                    <SelectItem value="Daily">
                      Daily
                    </SelectItem>

                    <SelectItem value="Weekly">
                      Weekly
                    </SelectItem>

                    <SelectItem value="Monthly">
                      Monthly
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {recurrenceType !==
                "None" && (
                <div className="space-y-2">
                  <Label>
                    Interval
                  </Label>

                  <Input
                    type="number"
                    min={1}
                    value={
                      recurrenceInterval
                    }
                    onChange={(
                      event,
                    ) =>
                      setRecurrenceInterval(
                        event.target
                          .value,
                      )
                    }
                  />

                  <p className="text-xs text-muted-foreground">
                    {recurrenceType ===
                    "Daily"
                      ? "Repeat every N day(s)."
                      : recurrenceType ===
                          "Weekly"
                        ? "Repeat every N week(s)."
                        : "Repeat every N month(s)."}
                  </p>
                </div>
              )}
            </div>

            {recurrenceType !==
              "None" && (
              <div className="space-y-2">
                <Label>
                  Recurrence End Date
                </Label>

                <Input
                  type="date"
                  value={
                    recurrenceEndDate
                  }
                  onChange={(event) =>
                    setRecurrenceEndDate(
                      event.target.value,
                    )
                  }
                />
              </div>
            )}
          </section>

          <section className="space-y-3 rounded-xl border p-4">
            <div>
              <Label>
                Dependencies
              </Label>

              <p className="mt-1 text-xs text-muted-foreground">
                Select tasks that must be completed before this task can proceed.
              </p>
            </div>

            {selectableDependencies.length ===
            0 ? (
              <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                No other tasks available.
              </div>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {selectableDependencies.map(
                  (item) => {
                    const selected =
                      dependencies.includes(
                        item.id,
                      );

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          toggleDependency(
                            item.id,
                          )
                        }
                        className={`rounded-lg border p-3 text-left transition-colors ${
                          selected
                            ? "border-primary bg-primary/5"
                            : "hover:bg-muted/50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">
                              {item.title}
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                              {item.project} ·{" "}
                              {item.status}
                            </p>
                          </div>

                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                              selected
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-muted-foreground/30"
                            }`}
                          >
                            {selected
                              ? "✓"
                              : ""}
                          </span>
                        </div>
                      </button>
                    );
                  },
                )}
              </div>
            )}

            {dependencies.length >
              0 && (
              <p className="text-xs font-medium text-muted-foreground">
                {dependencies.length}{" "}
                {dependencies.length ===
                1
                  ? "dependency"
                  : "dependencies"}{" "}
                selected.
              </p>
            )}
          </section>

          <section className="space-y-3 rounded-xl border p-4">
            <div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />

                <Label>
                  Task Watchers
                </Label>
              </div>

              <p className="mt-1 text-xs text-muted-foreground">
                Select people who should receive updates about this task.
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {taskWatchers.map(
                (watcher) => {
                  const selected =
                    watchers.includes(
                      watcher,
                    );

                  return (
                    <button
                      key={watcher}
                      type="button"
                      onClick={() =>
                        toggleWatcher(
                          watcher,
                        )
                      }
                      className={`rounded-lg border p-3 text-left transition-colors ${
                        selected
                          ? "border-primary bg-primary/5"
                          : "hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium">
                          {watcher}
                        </span>

                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                            selected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-muted-foreground/30"
                          }`}
                        >
                          {selected
                            ? "✓"
                            : ""}
                        </span>
                      </div>
                    </button>
                  );
                },
              )}
            </div>

            {watchers.length >
              0 && (
              <p className="text-xs font-medium text-muted-foreground">
                {watchers.length}{" "}
                {watchers.length ===
                1
                  ? "watcher"
                  : "watchers"}{" "}
                selected.
              </p>
            )}
          </section>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              handleOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Create Task"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}