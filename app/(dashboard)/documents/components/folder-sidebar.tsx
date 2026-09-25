"use client";

import {
  Folder,
  FolderOpen,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type { DocumentFolder } from "../types/document";

interface FolderSidebarProps {
  folders: DocumentFolder[];
  selectedFolderId: string;
  onFolderChange: (
    folderId: string,
  ) => void;
}

export function FolderSidebar({
  folders,
  selectedFolderId,
  onFolderChange,
}: FolderSidebarProps) {
  const renderFolder = (
    folder: DocumentFolder,
    level = 0,
  ) => {
    const children = folders.filter(
      (child) =>
        child.parentId === folder.id,
    );

    const active =
      selectedFolderId === folder.id;

    return (
      <div key={folder.id}>
        <button
          type="button"
          onClick={() =>
            onFolderChange(folder.id)
          }
          className={cn(
            "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
            active
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
          style={{
            paddingLeft: `${12 + level * 18}px`,
          }}
        >
          {active ? (
            <FolderOpen className="h-4 w-4 shrink-0" />
          ) : (
            <Folder className="h-4 w-4 shrink-0" />
          )}

          <span className="truncate">
            {folder.name}
          </span>
        </button>

        {children.map((child) =>
          renderFolder(
            child,
            level + 1,
          ),
        )}
      </div>
    );
  };

  const rootFolders = folders.filter(
    (folder) =>
      folder.parentId === null,
  );

  return (
    <aside className="rounded-xl border bg-card p-3">
      <div className="mb-3 px-2">
        <p className="text-sm font-semibold">
          Folders
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          Organize documents by category and folder.
        </p>
      </div>

      <div className="space-y-1">
        {rootFolders.map((folder) =>
          renderFolder(folder),
        )}
      </div>
    </aside>
  );
}