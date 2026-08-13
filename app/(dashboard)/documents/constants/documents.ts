import type {
  DocumentFolder,
  DocumentRecord,
} from "../types/document";

export const documentFolders: DocumentFolder[] = [
  {
    id: "folder-root",
    name: "All Documents",
    parentId: null,
    category: "Company Policies",
    description:
      "Root document repository.",
    createdAt: "01 Jan 2026",
  },

  {
    id: "folder-employee",
    name: "Employee Documents",
    parentId: "folder-root",
    category: "Employee Documents",
    description:
      "Employee identity and employment documents.",
    createdAt: "01 Jan 2026",
  },

  {
    id: "folder-policies",
    name: "Company Policies",
    parentId: "folder-root",
    category: "Company Policies",
    description:
      "Organization policies and guidelines.",
    createdAt: "01 Jan 2026",
  },

  {
    id: "folder-projects",
    name: "Project Files",
    parentId: "folder-root",
    category: "Project Files",
    description:
      "Files associated with organization projects.",
    createdAt: "01 Jan 2026",
  },

  {
    id: "folder-hr",
    name: "HR",
    parentId: "folder-employee",
    category: "Employee Documents",
    description:
      "Human Resources employee records.",
    createdAt: "02 Jan 2026",
  },

  {
    id: "folder-engineering",
    name: "Engineering",
    parentId: "folder-projects",
    category: "Project Files",
    description:
      "Engineering project documents.",
    createdAt: "02 Jan 2026",
  },
];

export const documents: DocumentRecord[] = [
  {
    id: "doc-1001",
    name: "Employee Handbook",
    fileName: "employee-handbook.pdf",
    fileType: "PDF",
    mimeType: "application/pdf",
    size: "2.4 MB",
    category: "Company Policies",
    folderId: "folder-policies",
    description:
      "Employee handbook containing company-wide workplace policies.",
    owner: "HR Department",
    createdBy: "Admin",
    createdAt: "05 Jan 2026",
    updatedAt: "12 Mar 2026",
    status: "Active",

    versions: [
      {
        id: "ver-1001-2",
        version: 2,
        fileName: "employee-handbook.pdf",
        uploadedBy: "Admin",
        uploadedAt: "12 Mar 2026",
        size: "2.4 MB",
        notes:
          "Updated leave and workplace conduct sections.",
      },
      {
        id: "ver-1001-1",
        version: 1,
        fileName: "employee-handbook.pdf",
        uploadedBy: "Admin",
        uploadedAt: "05 Jan 2026",
        size: "2.1 MB",
        notes:
          "Initial company handbook.",
      },
    ],

    permissions: {
      users: [],
      roles: [
        "Admin",
        "HR Manager",
        "Employee",
      ],
      permissions: [
        "View",
        "Download",
      ],
    },
  },

  {
    id: "doc-1002",
    name: "Arjun Mehta - Identity Documents",
    fileName: "arjun-mehta-identity.pdf",
    fileType: "PDF",
    mimeType: "application/pdf",
    size: "1.8 MB",
    category: "Employee Documents",
    folderId: "folder-hr",
    description:
      "Identity and employment documents for Arjun Mehta.",
    owner: "Arjun Mehta",
    createdBy: "HR Admin",
    createdAt: "12 Jan 2024",
    updatedAt: "12 Jan 2024",
    status: "Active",

    versions: [
      {
        id: "ver-1002-1",
        version: 1,
        fileName: "arjun-mehta-identity.pdf",
        uploadedBy: "HR Admin",
        uploadedAt: "12 Jan 2024",
        size: "1.8 MB",
        notes:
          "Initial employee identity document.",
      },
    ],

    permissions: {
      users: ["Arjun Mehta"],
      roles: ["HR Manager"],
      permissions: [
        "View",
        "Download",
      ],
    },
  },

  {
    id: "doc-1003",
    name: "Project Alpha Requirements",
    fileName: "project-alpha-requirements.docx",
    fileType: "DOCX",
    mimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    size: "842 KB",
    category: "Project Files",
    folderId: "folder-engineering",
    description:
      "Functional and technical requirements for Project Alpha.",
    owner: "Engineering",
    createdBy: "Project Manager",
    createdAt: "10 Feb 2026",
    updatedAt: "18 Feb 2026",
    status: "Active",

    versions: [
      {
        id: "ver-1003-3",
        version: 3,
        fileName: "project-alpha-requirements.docx",
        uploadedBy: "Project Manager",
        uploadedAt: "18 Feb 2026",
        size: "842 KB",
        notes:
          "Updated API and acceptance criteria.",
      },
      {
        id: "ver-1003-2",
        version: 2,
        fileName: "project-alpha-requirements.docx",
        uploadedBy: "Project Manager",
        uploadedAt: "15 Feb 2026",
        size: "801 KB",
        notes:
          "Added backend requirements.",
      },
      {
        id: "ver-1003-1",
        version: 1,
        fileName: "project-alpha-requirements.docx",
        uploadedBy: "Project Manager",
        uploadedAt: "10 Feb 2026",
        size: "760 KB",
        notes:
          "Initial requirements document.",
      },
    ],

    permissions: {
      users: [],
      roles: [
        "Super Admin",
        "Project Manager",
        "Department Manager",
      ],
      permissions: [
        "View",
        "Download",
        "Edit",
        "Share",
      ],
    },
  },

  {
    id: "doc-1004",
    name: "Attendance Policy",
    fileName: "attendance-policy.pdf",
    fileType: "PDF",
    mimeType: "application/pdf",
    size: "640 KB",
    category: "Company Policies",
    folderId: "folder-policies",
    description:
      "Organization attendance rules and working-hour policies.",
    owner: "HR Department",
    createdBy: "HR Admin",
    createdAt: "01 Feb 2026",
    updatedAt: "01 Feb 2026",
    status: "Active",

    versions: [
      {
        id: "ver-1004-1",
        version: 1,
        fileName: "attendance-policy.pdf",
        uploadedBy: "HR Admin",
        uploadedAt: "01 Feb 2026",
        size: "640 KB",
        notes:
          "Initial attendance policy.",
      },
    ],

    permissions: {
      users: [],
      roles: [
        "Admin",
        "HR Manager",
        "Department Manager",
        "Employee",
      ],
      permissions: [
        "View",
        "Download",
      ],
    },
  },
];