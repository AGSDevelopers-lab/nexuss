"use client";

import { useState } from "react";

import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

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

import type {
  Task,
  TaskPriority,
} from "../types/task";

interface TaskDialogProps {
  open?: boolean;
  onOpenChange?: (
    open: boolean,
  ) => void;

  onCreateTask?: (
    task: Task,
  ) => void;
}

export function TaskDialog({
  open: controlledOpen,
  onOpenChange,
  onCreateTask,
}: TaskDialogProps) {
  const [internalOpen, setInternalOpen] =
    useState(false);

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [assignee, setAssignee] =
    useState("");

  const [project, setProject] =
    useState("");

  const [priority, setPriority] =
    useState<TaskPriority>("Medium");

  const [dueDate, setDueDate] =
    useState("");

  const [estimatedHours, setEstimatedHours] =
    useState("");

  const [labels, setLabels] =
    useState<string[]>([]);

  const open =
    controlledOpen ?? internalOpen;

  const handleOpenChange = (
    value: boolean,
  ) => {
    setInternalOpen(value);
    onOpenChange?.(value);

    if (!value) {
      resetForm();
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setAssignee("");
    setProject("");
    setPriority("Medium");
    setDueDate("");
    setEstimatedHours("");
    setLabels([]);
  };

  const addLabel = () => {
    const label = window.prompt(
      "Enter task label",
    );

    if (
      label &&
      !labels.includes(label)
    ) {
      setLabels((current) => [
        ...current,
        label,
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

  const handleCreate = () => {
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

    const newTask: Task = {
      id: `task-${Date.now()}`,

      title: title.trim(),

      description:
        description.trim() ||
        "No description provided.",

      assignee,

      project,

      dueDate,

      priority,

      status: "Todo",

      estimatedHours:
        Number(estimatedHours) || 0,

      actualHours: 0,

      labels,

      checklist: [],

      subtasks: [],
    };

    onCreateTask?.(newTask);

    handleOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Create Task
          </DialogTitle>

          <DialogDescription>
            Create, assign and configure a new task.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Basic Information */}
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

          {/* Assignment */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>
                Assignee *
              </Label>

              <Select
                value={assignee}
                onValueChange={(value) =>
                  setAssignee(value ?? "")
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select employee" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Arjun Mehta">
                    Arjun Mehta
                  </SelectItem>

                  <SelectItem value="Priya Sharma">
                    Priya Sharma
                  </SelectItem>

                  <SelectItem value="Rahul Verma">
                    Rahul Verma
                  </SelectItem>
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
                  setProject(value ?? "")
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="HRMS">
                    HRMS
                  </SelectItem>

                  <SelectItem value="Workforce Hub">
                    Workforce Hub
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </section>

          {/* Configuration */}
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

            <div className="space-y-2">
              <Label>
                Estimated Hours
              </Label>

              <Input
                type="number"
                min="0"
                step="0.5"
                value={estimatedHours}
                onChange={(event) =>
                  setEstimatedHours(
                    event.target.value,
                  )
                }
                placeholder="8"
              />
            </div>
          </section>

          {/* Labels */}
          <section className="space-y-3">
            <Label>
              Task Labels
            </Label>

            <div className="flex flex-wrap gap-2">
              {labels.map((label) => (
                <Badge
                  key={label}
                  variant="secondary"
                  className="gap-1"
                >
                  {label}

                  <button
                    type="button"
                    onClick={() =>
                      removeLabel(label)
                    }
                    className="rounded-full hover:bg-muted"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}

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
            onClick={handleCreate}
          >
            Create Task
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}