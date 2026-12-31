"use client";

import {
  useState,
} from "react";

import {
  CopyPlus,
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

import type { ProjectPriority, ProjectRisk } from "../types/project";
import type { ProjectTemplate } from "../types/project-template";

interface ProjectTemplateDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  template?: ProjectTemplate | null;

  onSave: (
    template: ProjectTemplate,
  ) => void;
}

export function ProjectTemplateDialog(props: ProjectTemplateDialogProps) {
  return (
    <ProjectTemplateDialogInner
      key={props.open ? (props.template?.id ?? "new") : "closed"}
      {...props}
    />
  );
}

function ProjectTemplateDialogInner({
  open,
  onOpenChange,
  template,
  onSave,
}: ProjectTemplateDialogProps) {
  const isEditing =
    Boolean(template);

  const [name, setName] =
    useState(template?.name ?? "");

  const [description, setDescription] =
    useState(template?.description ?? "");

  const [client, setClient] =
    useState(template?.defaultClient ?? "Internal");

  const [priority, setPriority] =
    useState<ProjectPriority>(template?.defaultPriority ?? "Medium");

  const [risk, setRisk] =
    useState<ProjectRisk>(template?.defaultRisk ?? "Low");

  const [budget, setBudget] =
    useState(template ? String(template.defaultBudget) : "250000");

  const [teamSize, setTeamSize] =
    useState(template ? String(template.defaultTeamSize) : "4");

  const [milestones, setMilestones] =
    useState(
      template
        ? template.milestones
            .map((milestone) => milestone.title)
            .join("\n")
        : "Requirements & Planning\nImplementation\nTesting\nRelease",
    );

  const handleSave = () => {
    if (!name.trim()) {
      return;
    }

    const milestoneTitles =
      milestones
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

    const savedTemplate: ProjectTemplate = {
      id:
        template?.id ??
        `template-${Date.now()}`,

      name: name.trim(),

      description:
        description.trim() ||
        "Reusable project template.",

      defaultClient:
        client.trim(),

      defaultPriority:
        priority,

      defaultRisk:
        risk,

      defaultStatus:
        "Planning",

      defaultBudget:
        Math.max(
          0,
          Number(budget) || 0,
        ),

      defaultTeamSize:
        Math.max(
          0,
          Number(teamSize) || 0,
        ),

      milestones:
        milestoneTitles.map(
          (title, index) => ({
            id: `${
              template?.id ??
              `template-${Date.now()}`
            }-milestone-${index + 1}`,
            title,
          }),
        ),
    };

    onSave(savedTemplate);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CopyPlus className="h-4 w-4" />
            </div>

            <div>
              <DialogTitle>
                {isEditing
                  ? "Edit Project Template"
                  : "Create Project Template"}
              </DialogTitle>

              <DialogDescription>
                Define reusable project defaults and milestone structure.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="grid gap-5 py-4">
          <div className="space-y-2">
            <Label>
              Template Name
            </Label>

            <Input
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value,
                )
              }
              placeholder="Software Product"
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
              placeholder="Reusable template for software projects."
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>
                Default Client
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
                Default Team Size
              </Label>

              <Input
                type="number"
                min={0}
                value={teamSize}
                onChange={(event) =>
                  setTeamSize(
                    event.target.value,
                  )
                }
              />
            </div>

            <div className="space-y-2">
              <Label>
                Default Budget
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
              />
            </div>

            <div className="space-y-2">
              <Label>
                Default Priority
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

            <div className="space-y-2 md:col-span-2">
              <Label>
                Default Risk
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
          </div>

          <div className="space-y-2">
            <Label>
              Default Milestones
            </Label>

            <textarea
              value={milestones}
              onChange={(event) =>
                setMilestones(
                  event.target.value,
                )
              }
              placeholder={
                "Requirements & Planning\nImplementation\nTesting\nRelease"
              }
              className="min-h-32 w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />

            <p className="text-xs text-muted-foreground">
              Enter one milestone per line. Dates are assigned after the project is created.
            </p>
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
            disabled={!name.trim()}
            onClick={handleSave}
          >
            {isEditing
              ? "Save Template"
              : "Create Template"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}