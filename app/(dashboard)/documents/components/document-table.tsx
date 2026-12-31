"use client";

import {
  Archive,
  Download,
  FileText,
  MoreHorizontal,
  Pencil,
  Shield,
  Trash2,
  History,
  Eye,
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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

import type { DocumentRecord } from "../types/document";

interface DocumentTableProps {
  documents: DocumentRecord[];

  onView: (
    document: DocumentRecord,
  ) => void;

  onEdit: (
    document: DocumentRecord,
  ) => void;

  onDelete: (
    document: DocumentRecord,
  ) => void;

  onVersionHistory: (
    document: DocumentRecord,
  ) => void;

  onPermissions: (
    document: DocumentRecord,
  ) => void;

  onDownload: (
    document: DocumentRecord,
  ) => void;

  onArchive: (
    document: DocumentRecord,
  ) => void;
}

function getFileIcon(
  fileType: DocumentRecord["fileType"],
) {
  return (
    <FileText className="h-5 w-5" aria-label={fileType} />
  );
}

export function DocumentTable({
  documents,
  onView,
  onEdit,
  onDelete,
  onVersionHistory,
  onPermissions,
  onDownload,
  onArchive,
}: DocumentTableProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <CardTitle>
              Documents
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Files stored across employees, company policies and projects.
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {documents.length}{" "}
            {documents.length === 1
              ? "document"
              : "documents"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto p-0">
        {documents.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>

            <p className="mt-3 font-medium">
              No documents found
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search, folder or filters.
            </p>
          </div>
        ) : (
          <Table className="min-w-300">
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">
                  Document
                </TableHead>

                <TableHead>
                  Category
                </TableHead>

                <TableHead>
                  Owner
                </TableHead>

                <TableHead>
                  Version
                </TableHead>

                <TableHead>
                  Size
                </TableHead>

                <TableHead>
                  Status
                </TableHead>

                <TableHead>
                  Updated
                </TableHead>

                <TableHead className="pr-6 text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {documents.map(
                (document) => (
                  <TableRow
                    key={document.id}
                  >
                    <TableCell className="pl-6">
                      <button
                        type="button"
                        onClick={() =>
                          onView(
                            document,
                          )
                        }
                        className="group flex max-w-95 items-center gap-3 text-left"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          {getFileIcon(
                            document.fileType,
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-medium group-hover:text-primary">
                            {document.name}
                          </p>

                          <p className="truncate text-xs text-muted-foreground">
                            {
                              document.fileName
                            }
                          </p>
                        </div>
                      </button>
                    </TableCell>

                    <TableCell>
                      <Badge variant="secondary">
                        {document.category}
                      </Badge>
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      {document.owner}
                    </TableCell>

                    <TableCell>
                      v
                      {
                        document
                          .versions
                          .length
                      }
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      {document.size}
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          document.status ===
                          "Active"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {document.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      {document.updatedAt}
                    </TableCell>

                    <TableCell className="pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${document.name}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              onView(
                                document,
                              )
                            }
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onDownload(
                                document,
                              )
                            }
                          >
                            <Download className="mr-2 h-4 w-4" />
                            Download
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onEdit(
                                document,
                              )
                            }
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Metadata
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onVersionHistory(
                                document,
                              )
                            }
                          >
                            <History className="mr-2 h-4 w-4" />
                            Version History
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onPermissions(
                                document,
                              )
                            }
                          >
                            <Shield className="mr-2 h-4 w-4" />
                            Permissions
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              onArchive(
                                document,
                              )
                            }
                          >
                            <Archive className="mr-2 h-4 w-4" />
                            {document.status ===
                            "Active"
                              ? "Archive"
                              : "Restore"}
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() =>
                              onDelete(
                                document,
                              )
                            }
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}