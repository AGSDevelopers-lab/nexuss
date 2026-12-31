"use client";

import {
  useState,
} from "react";

import {
  formatDisplayDate,
  toIsoDateString,
} from "@/lib/date-utils";

import {
  CalendarDays,
  FileText,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  Project,
  ProjectPriority,
  ProjectRisk,
} from "../types/project";

import type { ProjectTemplate } from "../types/project-template";

interface ProjectDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  project?: Project | null;

  template?: ProjectTemplate | null;

  onSave?: (
    project: Project,
  ) => void;
}

export function ProjectDialog(props: ProjectDialogProps) {
  return (
    <ProjectDialogInner
      key={
        props.open
          ? (props.project?.id ??
            (props.template ? `template-${props.template.id}` : "new"))
          : "closed"
      }
      {...props}
    />
  );
}

function ProjectDialogInner({
  open,
  onOpenChange,
  project,
  template,
  onSave,
}: ProjectDialogProps) {
  const isEditing =
    Boolean(project);

  const [
    name,
    setName,
  ] = useState(project?.name ?? "");

  const [
    description,
    setDescription,
  ] = useState(
    project?.description ?? template?.description ?? "",
  );

  const [
    client,
    setClient,
  ] = useState(
    project?.client ?? template?.defaultClient ?? "",
  );

  const [
    manager,
    setManager,
  ] = useState(project?.manager ?? "");

  const [
    priority,
    setPriority,
  ] = useState<ProjectPriority>(
    project?.priority ?? template?.defaultPriority ?? "Medium",
  );

  const [
    risk,
    setRisk,
  ] = useState<ProjectRisk>(
    project?.risk ?? template?.defaultRisk ?? "Low",
  );

  const [
    startDate,
    setStartDate,
  ] = useState(toIsoDateString(project?.startDate ?? ""));

  const [
    deadline,
    setDeadline,
  ] = useState(toIsoDateString(project?.deadline ?? ""));

  const [
    budget,
    setBudget,
  ] = useState(
    project
      ? String(project.budget)
      : template
        ? String(template.defaultBudget)
        : "",
  );

  const [
    teamSize,
    setTeamSize,
  ] = useState(
    project
      ? String(project.teamSize)
      : template
        ? String(template.defaultTeamSize)
        : "",
  );

  const hasInvalidDateRange = Boolean(
    startDate && deadline && deadline < startDate,
  );

  const handleSave = () => {
    if (
      !name.trim() ||
      !manager.trim() ||
      hasInvalidDateRange
    ) {
      return;
    }

    const templateMilestones =
      template?.milestones.map(
        (milestone) => ({
          id: `milestone-${Date.now()}-${milestone.id}`,
          title: milestone.title,
          dueDate:
            "Not scheduled",
          completed: false,
        }),
      ) ?? [];

    const newProject: Project = {
      id:
        project?.id ??
        `project-${Date.now()}`,

      name: name.trim(),

      description:
        description.trim() ||
        "No project description provided.",

      client:
        client.trim() ||
        "Internal",

      manager:
        manager.trim(),

      teamSize:
        Math.max(0, Number(teamSize) || 0),

      startDate:
        startDate
          ? formatDisplayDate(startDate)
          : project?.startDate,

      deadline:
        deadline
          ? formatDisplayDate(deadline)
          : (project?.deadline || "Not specified"),

      priority,

      status:
        project?.status ??
        template?.defaultStatus ??
        "Planning",

      progress:
        project?.progress ?? 0,

      risk,

      budget:
        Math.max(0, Number(budget) || 0),

      spent:
        project?.spent ?? 0,

      milestones:
        project?.milestones ??
        templateMilestones,

      documents:
        project?.documents ?? [],

      isArchived:
        project?.isArchived ??
        false,
    };

    onSave?.(newProject);
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? "Edit Project"
              : template
                ? `Create from ${template.name}`
                : "Create Project"}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? "Update project information and delivery details."
              : template
                ? "Review the template defaults and customize the new project before creating it."
                : "Set up the project and define its initial delivery details."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {template && !isEditing && (
            <div className="rounded-lg border bg-muted/30 p-4">
              <p className="font-medium">
                Template
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {template.name} ·{" "}
                {
                  template.milestones
                    .length
                }{" "}
                default milestones
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label>
              Project Name *
            </Label>

            <Input
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value,
                )
              }
              placeholder="HRMS Admin Portal"
            />
          </div>

          <div className="space-y-2">
            <Label>
              Description
            </Label>

            <Input
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value,
                )
              }
              placeholder="Describe the project..."
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>
                Client
              </Label>

              <Input
                value={client}
                onChange={(event) =>
                  setClient(
                    event.target.value,
                  )
                }
                placeholder="Internal"
              />
            </div>

            <div className="space-y-2">
              <Label>
                Project Manager *
              </Label>

              <Input
                value={manager}
                onChange={(event) =>
                  setManager(
                    event.target.value,
                  )
                }
                placeholder="Rahul Verma"
              />
            </div>

            <div className="space-y-2">
              <Label>
                Priority
              </Label>

              <Select
                value={priority}
                onValueChange={(value) =>
                  setPriority(
                    value as ProjectPriority,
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
                Risk Status
              </Label>

              <Select
                value={risk}
                onValueChange={(value) =>
                  setRisk(
                    value as ProjectRisk,
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Low">
                    Low
                  </SelectItem>

                  <SelectItem value="Medium">
                    Medium
                  </SelectItem>

                  <SelectItem value="High">
                    High
                  </SelectItem>

                  <SelectItem value="Critical">
                    Critical
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>
                Start Date
              </Label>

              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  type="date"
                  value={startDate}
                  onChange={(event) =>
                    setStartDate(
                      event.target.value,
                    )
                  }
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>
                Deadline
              </Label>

              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  type="date"
                  value={deadline}
                  min={startDate || undefined}
                  onChange={(event) =>
                    setDeadline(
                      event.target.value,
                    )
                  }
                  className="pl-10"
                />
              </div>
              {hasInvalidDateRange && (
                <p className="text-xs text-destructive">
                  Deadline must be on or after Start Date.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>
                Budget
              </Label>

              <Input
                type="number"
                min={0}
                value={budget}
                onChange={(event) =>
                  setBudget(
                    event.target.value,
                  )
                }
                placeholder="450000"
              />
            </div>

            <div className="space-y-2">
              <Label>
                Team Size
              </Label>

              <div className="relative">
                <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  type="number"
                  min={0}
                  value={teamSize}
                  onChange={(event) =>
                    setTeamSize(
                      event.target.value,
                    )
                  }
                  placeholder="8"
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-muted/30 p-4">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 text-primary" />

              <div>
                <p className="font-medium">
                  Project documents
                </p>

                <p className="text-sm text-muted-foreground">
                  Documents can be attached after the project is created.
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              onOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={
              !name.trim() ||
              !manager.trim() ||
              hasInvalidDateRange
            }
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Create Project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}