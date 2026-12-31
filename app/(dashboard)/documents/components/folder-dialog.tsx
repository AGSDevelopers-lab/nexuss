"use client";

import {
  useState,
} from "react";

import { getLocalTodayDisplay } from "@/lib/date-utils";

import {
  FolderPlus,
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
  DocumentCategory,
  DocumentFolder,
} from "../types/document";

interface FolderDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  folders: DocumentFolder[];

  onSave: (
    folder: DocumentFolder,
  ) => void;
}

export function FolderDialog(props: FolderDialogProps) {
  return (
    <FolderDialogInner
      key={props.open ? "open" : "closed"}
      {...props}
    />
  );
}

function FolderDialogInner({
  open,
  onOpenChange,
  folders,
  onSave,
}: FolderDialogProps) {
  const [name, setName] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [category, setCategory] =
    useState<DocumentCategory>(
      "Company Policies",
    );

  const [parentId, setParentId] =
    useState("folder-root");

  const handleSave = () => {
    if (!name.trim()) {
      return;
    }

    onSave({
      id: `folder-${Date.now()}`,
      name: name.trim(),
      parentId,
      category,
      description:
        description.trim(),
      createdAt: getLocalTodayDisplay(),
    });

    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FolderPlus className="h-4 w-4" />
            </div>

            <div>
              <DialogTitle>
                Create Folder
              </DialogTitle>

              <DialogDescription>
                Organize your document repository using folders.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label>
              Folder Name
            </Label>

            <Input
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value,
                )
              }
              placeholder="Finance Policies"
            />
          </div>

          <div className="space-y-2">
            <Label>
              Category
            </Label>

            <Select
              value={category}
              onValueChange={(value) =>
                setCategory(
                  value as DocumentCategory,
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Employee Documents">
                  Employee Documents
                </SelectItem>

                <SelectItem value="Company Policies">
                  Company Policies
                </SelectItem>

                <SelectItem value="Project Files">
                  Project Files
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>
              Parent Folder
            </Label>

            <Select
              value={parentId}
              items={Object.fromEntries(
                folders.map((folder) => [folder.id, folder.name]),
              )}
              onValueChange={(value) =>
                setParentId(
                  value ??
                    "folder-root",
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {folders.map(
                  (folder) => (
                    <SelectItem
                      key={folder.id}
                      value={folder.id}
                    >
                      {folder.name}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>
              Description
            </Label>

            <textarea
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value,
                )
              }
              placeholder="Describe this folder..."
              className="min-h-24 w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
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
            Create Folder
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}