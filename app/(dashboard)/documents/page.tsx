"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  DocumentDetailsSheet,
  DocumentDialog,
  DocumentHeader,
  DocumentPermissionDialog,
  DocumentTable,
  DocumentToolbar,
  FolderDialog,
  FolderSidebar,
  VersionHistorySheet,
} from "./components/index";

import {
  documents as initialDocuments,
  documentFolders as initialFolders,
} from "./constants/documents";

import type {
  DocumentFolder,
  DocumentRecord,
} from "./types/document";

const DOCUMENT_STORAGE_KEY =
  "amrut-document-management-documents";

const FOLDER_STORAGE_KEY =
  "amrut-document-management-folders";

export default function DocumentsPage() {
  const [
    documentList,
    setDocumentList,
  ] = useState<DocumentRecord[]>(
    initialDocuments,
  );

  const [
    folderList,
    setFolderList,
  ] = useState<DocumentFolder[]>(
    initialFolders,
  );

  const [
    selectedFolderId,
    setSelectedFolderId,
  ] = useState("folder-root");

  const [search, setSearch] =
    useState("");

  const [
    category,
    setCategory,
  ] = useState("All Categories");

  const [status, setStatus] =
    useState("All Status");

  const [
    selectedDocument,
    setSelectedDocument,
  ] = useState<DocumentRecord | null>(
    null,
  );

  const [
    editingDocument,
    setEditingDocument,
  ] = useState<DocumentRecord | null>(
    null,
  );

  const [
    detailsOpen,
    setDetailsOpen,
  ] = useState(false);

  const [
    documentDialogOpen,
    setDocumentDialogOpen,
  ] = useState(false);

  const [
    versionDocument,
    setVersionDocument,
  ] = useState<DocumentRecord | null>(
    null,
  );

  const [
    versionHistoryOpen,
    setVersionHistoryOpen,
  ] = useState(false);

  const [
    permissionDocument,
    setPermissionDocument,
  ] = useState<DocumentRecord | null>(
    null,
  );

  const [
    permissionDialogOpen,
    setPermissionDialogOpen,
  ] = useState(false);

  const [
    folderDialogOpen,
    setFolderDialogOpen,
  ] = useState(false);

  useEffect(() => {
    try {
      const storedDocuments =
        window.localStorage.getItem(
          DOCUMENT_STORAGE_KEY,
        );

      if (storedDocuments) {
        const parsed =
          JSON.parse(
            storedDocuments,
          ) as DocumentRecord[];

        if (Array.isArray(parsed)) {
          setDocumentList(parsed);
        }
      }

      const storedFolders =
        window.localStorage.getItem(
          FOLDER_STORAGE_KEY,
        );

      if (storedFolders) {
        const parsed =
          JSON.parse(
            storedFolders,
          ) as DocumentFolder[];

        if (Array.isArray(parsed)) {
          setFolderList(parsed);
        }
      }
    } catch {
      window.localStorage.removeItem(
        DOCUMENT_STORAGE_KEY,
      );

      window.localStorage.removeItem(
        FOLDER_STORAGE_KEY,
      );
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      DOCUMENT_STORAGE_KEY,
      JSON.stringify(documentList),
    );
  }, [documentList]);

  useEffect(() => {
    window.localStorage.setItem(
      FOLDER_STORAGE_KEY,
      JSON.stringify(folderList),
    );
  }, [folderList]);

  const filteredDocuments =
    useMemo(() => {
      const query =
        search.toLowerCase().trim();

      return documentList.filter(
        (document) => {
          const matchesFolder =
            selectedFolderId ===
              "folder-root" ||
            document.folderId ===
              selectedFolderId;

          const matchesSearch =
            !query ||
            document.name
              .toLowerCase()
              .includes(query) ||
            document.fileName
              .toLowerCase()
              .includes(query) ||
            document.owner
              .toLowerCase()
              .includes(query) ||
            document.category
              .toLowerCase()
              .includes(query);

          const matchesCategory =
            category ===
              "All Categories" ||
            document.category ===
              category;

          const matchesStatus =
            status === "All Status" ||
            document.status === status;

          return (
            matchesFolder &&
            matchesSearch &&
            matchesCategory &&
            matchesStatus
          );
        },
      );
    }, [
      documentList,
      selectedFolderId,
      search,
      category,
      status,
    ]);

  const handleUpload = () => {
    setEditingDocument(null);
    setDocumentDialogOpen(true);
  };

  const handleEdit = (
    document: DocumentRecord,
  ) => {
    setEditingDocument(document);
    setDocumentDialogOpen(true);
  };

  const handleView = (
    document: DocumentRecord,
  ) => {
    setSelectedDocument(document);
    setDetailsOpen(true);
  };

  const handleDelete = (
    document: DocumentRecord,
  ) => {
    const confirmed =
      window.confirm(
        `Delete "${document.name}"?\n\nThis action cannot be undone.`,
      );

    if (!confirmed) {
      return;
    }

    setDocumentList(
      (current) =>
        current.filter(
          (item) =>
            item.id !== document.id,
        ),
    );

    if (
      selectedDocument?.id ===
      document.id
    ) {
      setSelectedDocument(null);
      setDetailsOpen(false);
    }

    if (
      editingDocument?.id ===
      document.id
    ) {
      setEditingDocument(null);
      setDocumentDialogOpen(false);
    }
  };

  const handleArchive = (
    document: DocumentRecord,
  ) => {
    setDocumentList(
      (current) =>
        current.map(
          (item) =>
            item.id === document.id
              ? {
                  ...item,
                  status:
                    item.status ===
                    "Active"
                      ? "Archived"
                      : "Active",
                }
              : item,
        ),
    );
  };

  const handleSaveDocument = (
    updatedDocument: DocumentRecord,
  ) => {
    setDocumentList(
      (current) => {
        const exists =
          current.some(
            (item) =>
              item.id ===
              updatedDocument.id,
          );

        if (!exists) {
          return [
            ...current,
            updatedDocument,
          ];
        }

        return current.map(
          (item) =>
            item.id ===
            updatedDocument.id
              ? updatedDocument
              : item,
        );
      },
    );

    setSelectedDocument(
      (current) =>
        current?.id ===
        updatedDocument.id
          ? updatedDocument
          : current,
    );

    setEditingDocument(null);
    setDocumentDialogOpen(false);
  };

  const handleVersionHistory = (
    document: DocumentRecord,
  ) => {
    setVersionDocument(document);
    setVersionHistoryOpen(true);
  };

  const handlePermissions = (
    document: DocumentRecord,
  ) => {
    setPermissionDocument(document);
    setPermissionDialogOpen(true);
  };

  const handlePermissionSave = (
    documentId: string,
    permissions: DocumentRecord["permissions"],
  ) => {
    setDocumentList(
      (current) =>
        current.map(
          (document) =>
            document.id ===
            documentId
              ? {
                  ...document,
                  permissions,
                  updatedAt:
                    new Date().toLocaleDateString(
                      "en-IN",
                    ),
                }
              : document,
        ),
    );

    setPermissionDocument(
      (current) =>
        current?.id ===
        documentId
          ? {
              ...current,
              permissions,
            }
          : current,
    );
  };

  const handleCreateFolder = (
    folder: DocumentFolder,
  ) => {
    setFolderList(
      (current) => [
        ...current,
        folder,
      ],
    );

    setSelectedFolderId(
      folder.id,
    );
  };

  const handleDownload = (
    document: DocumentRecord,
  ) => {
    const content = [
      `Document: ${document.name}`,
      `File: ${document.fileName}`,
      `Category: ${document.category}`,
      `Owner: ${document.owner}`,
      `Version: ${document.versions[0]?.version ?? 1}`,
      "",
      document.description,
    ].join("\n");

    const blob = new Blob(
      [content],
      {
        type: "text/plain;charset=utf-8",
      },
    );

    const url =
      URL.createObjectURL(
        blob,
      );

    const link =
      window.document.createElement(
        "a",
      );

    link.href = url;
    link.download =
      document.fileName;

    window.document.body.appendChild(
      link,
    );

    link.click();

    window.document.body.removeChild(
      link,
    );

    URL.revokeObjectURL(
      url,
    );
  };

  return (
    <main className="space-y-7">
      <DocumentHeader
        onUpload={handleUpload}
        onCreateFolder={() =>
          setFolderDialogOpen(true)
        }
      />

      <DocumentToolbar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={
          setCategory
        }
        status={status}
        onStatusChange={
          setStatus
        }
      />

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <FolderSidebar
          folders={folderList}
          selectedFolderId={
            selectedFolderId
          }
          onFolderChange={
            setSelectedFolderId
          }
        />

        <DocumentTable
          documents={
            filteredDocuments
          }
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onVersionHistory={
            handleVersionHistory
          }
          onPermissions={
            handlePermissions
          }
          onDownload={handleDownload}
          onArchive={handleArchive}
        />
      </div>

      <DocumentDetailsSheet
        document={selectedDocument}
        open={detailsOpen}
        onOpenChange={
          setDetailsOpen
        }
      />

      <VersionHistorySheet
        document={versionDocument}
        open={versionHistoryOpen}
        onOpenChange={
          setVersionHistoryOpen
        }
      />

      <DocumentPermissionDialog
        document={permissionDocument}
        open={permissionDialogOpen}
        onOpenChange={
          setPermissionDialogOpen
        }
        onSave={
          handlePermissionSave
        }
      />

      <DocumentDialog
        document={editingDocument}
        open={documentDialogOpen}
        onOpenChange={(open) => {
          setDocumentDialogOpen(
            open,
          );

          if (!open) {
            setEditingDocument(
              null,
            );
          }
        }}
        folders={folderList}
        defaultFolderId={
          selectedFolderId ===
          "folder-root"
            ? "folder-policies"
            : selectedFolderId
        }
        onSave={
          handleSaveDocument
        }
      />

      <FolderDialog
        open={folderDialogOpen}
        onOpenChange={
          setFolderDialogOpen
        }
        folders={folderList}
        onSave={
          handleCreateFolder
        }
      />
    </main>
  );
}