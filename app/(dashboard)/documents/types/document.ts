export type DocumentCategory =
  | "Employee Documents"
  | "Company Policies"
  | "Project Files";

export type DocumentStatus =
  | "Active"
  | "Archived";

export type DocumentPermission =
  | "View"
  | "Download"
  | "Edit"
  | "Delete"
  | "Share";

export type DocumentFileType =
  | "PDF"
  | "DOCX"
  | "XLSX"
  | "PPTX"
  | "PNG"
  | "JPG"
  | "TXT";

export interface DocumentVersion {
  id: string;
  version: number;
  fileName: string;
  uploadedBy: string;
  uploadedAt: string;
  size: string;
  notes: string;
}

export interface DocumentPermissions {
  users: string[];
  roles: string[];
  permissions: DocumentPermission[];
}

export interface DocumentFolder {
  id: string;
  name: string;
  parentId: string | null;
  category: DocumentCategory;
  description?: string;
  createdAt: string;
}

export interface DocumentRecord {
  id: string;
  name: string;
  fileName: string;
  fileType: DocumentFileType;
  mimeType: string;
  size: string;
  category: DocumentCategory;
  folderId: string;
  description: string;

  owner: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;

  status: DocumentStatus;

  versions: DocumentVersion[];

  permissions: DocumentPermissions;
}