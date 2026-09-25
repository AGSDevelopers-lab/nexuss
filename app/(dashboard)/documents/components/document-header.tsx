import {
  FileText,
  FolderPlus,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface DocumentHeaderProps {
  onUpload: () => void;
  onCreateFolder: () => void;
}

export function DocumentHeader({
  onUpload,
  onCreateFolder,
}: DocumentHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" />

          <h1 className="text-3xl font-bold tracking-tight">
            Document Management
          </h1>
        </div>

        <p className="max-w-3xl text-muted-foreground">
          Manage employee documents, company policies and project files
          with folders, version history and permission controls.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCreateFolder}
        >
          <FolderPlus className="mr-2 h-4 w-4" />
          New Folder
        </Button>

        <Button
          type="button"
          onClick={onUpload}
        >
          <Upload className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </div>
    </div>
  );
}