"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  FilePlus2,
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
  DocumentFileType,
  DocumentRecord,
} from "../types/document";

import type { DocumentFolder } from "../types/document";

interface DocumentDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  document?: DocumentRecord | null;

  folders: DocumentFolder[];

  defaultFolderId: string;

  onSave: (
    document: DocumentRecord,
  ) => void;
}

export function DocumentDialog({
  open,
  onOpenChange,
  document,
  folders,
  defaultFolderId,
  onSave,
}: DocumentDialogProps) {
  const isEditing =
    Boolean(document);

  const [name, setName] =
    useState("");

  const [fileName, setFileName] =
    useState("");

  const [fileType, setFileType] =
    useState<DocumentFileType>("PDF");

  const [category, setCategory] =
    useState<DocumentCategory>(
      "Company Policies",
    );

  const [folderId, setFolderId] =
    useState(defaultFolderId);

  const [description, setDescription] =
    useState("");

  const [owner, setOwner] =
    useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    if (document) {
      setName(document.name);
      setFileName(
        document.fileName,
      );
      setFileType(
        document.fileType,
      );
      setCategory(
        document.category,
      );
      setFolderId(
        document.folderId,
      );
      setDescription(
        document.description,
      );
      setOwner(document.owner);
    } else {
      setName("");
      setFileName("");
      setFileType("PDF");
      setCategory(
        "Company Policies",
      );
      setFolderId(
        defaultFolderId,
      );
      setDescription("");
      setOwner("");
    }
  }, [
    document,
    open,
    defaultFolderId,
  ]);

  const handleSave = () => {
    if (
      !name.trim() ||
      !fileName.trim() ||
      !owner.trim() ||
      !folderId
    ) {
      return;
    }

    if (document) {
      const updatedDocument: DocumentRecord =
        {
          ...document,
          name: name.trim(),
          fileName:
            fileName.trim(),
          fileType,
          category,
          folderId,
          description:
            description.trim(),
          owner: owner.trim(),
          updatedAt:
            new Date()
              .toLocaleDateString(
                "en-IN",
              ),
        };

      onSave(updatedDocument);
      return;
    }

    const now = new Date();

    const newDocument: DocumentRecord =
      {
        id: `doc-${Date.now()}`,
        name: name.trim(),
        fileName:
          fileName.trim(),
        fileType,
        mimeType:
          fileType === "PDF"
            ? "application/pdf"
            : "application/octet-stream",
        size: "0 KB",
        category,
        folderId,
        description:
          description.trim(),
        owner: owner.trim(),
        createdBy: "Admin",
        createdAt:
          now.toLocaleDateString(
            "en-IN",
          ),
        updatedAt:
          now.toLocaleDateString(
            "en-IN",
          ),
        status: "Active",

        versions: [
          {
            id: `version-${Date.now()}`,
            version: 1,
            fileName:
              fileName.trim(),
            uploadedBy: "Admin",
            uploadedAt:
              now.toLocaleDateString(
                "en-IN",
              ),
            size: "0 KB",
            notes:
              "Initial document upload.",
          },
        ],

        permissions: {
          users: [],
          roles: [
            "Admin",
          ],
          permissions: [
            "View",
            "Download",
          ],
        },
      };

    onSave(newDocument);
  };

  const availableFolders =
    folders.filter(
      (folder) =>
        folder.id !==
        "folder-root",
    );

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FilePlus2 className="h-4 w-4" />
            </div>

            <div>
              <DialogTitle>
                {isEditing
                  ? "Edit Document"
                  : "Upload Document"}
              </DialogTitle>

              <DialogDescription>
                {isEditing
                  ? "Update document metadata."
                  : "Add a document to your organization repository."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="grid gap-5 py-4 md:grid-cols-2">
          <Field
            label="Document Name"
            value={name}
            onChange={setName}
            placeholder="Employee Handbook"
          />

          <Field
            label="File Name"
            value={fileName}
            onChange={setFileName}
            placeholder="employee-handbook.pdf"
          />

          <div className="space-y-2">
            <Label>
              File Type
            </Label>

            <Select
              value={fileType}
              onValueChange={(value) =>
                setFileType(
                  value as DocumentFileType,
                )
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="PDF">
                  PDF
                </SelectItem>

                <SelectItem value="DOCX">
                  DOCX
                </SelectItem>

                <SelectItem value="XLSX">
                  XLSX
                </SelectItem>

                <SelectItem value="PPTX">
                  PPTX
                </SelectItem>

                <SelectItem value="PNG">
                  PNG
                </SelectItem>

                <SelectItem value="JPG">
                  JPG
                </SelectItem>

                <SelectItem value="TXT">
                  TXT
                </SelectItem>
              </SelectContent>
            </Select>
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
              Folder
            </Label>

            <Select
              value={folderId}
              onValueChange={(value) =>
                setFolderId(
                  value ?? "",
                )
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select folder" />
              </SelectTrigger>

              <SelectContent>
                {availableFolders.map(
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

          <Field
            label="Owner"
            value={owner}
            onChange={setOwner}
            placeholder="HR Department"
          />

          <div className="space-y-2 md:col-span-2">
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
              placeholder="Describe the purpose of this document..."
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
            disabled={
              !name.trim() ||
              !fileName.trim() ||
              !owner.trim() ||
              !folderId
            }
            onClick={handleSave}
          >
            {isEditing
              ? "Save Changes"
              : "Upload Document"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (
    value: string,
  ) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      <Input
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value,
          )
        }
        placeholder={placeholder}
      />
    </div>
  );
}