export interface PermissionGroup {
  title: string;
  description: string;
  permissions: string[];
}

export const permissionGroups: PermissionGroup[] = [
  {
    title: "Dashboard",
    description: "Access organization dashboard and analytics.",
    permissions: ["View"],
  },

  {
    title: "Employees",
    description: "Manage employee records and workforce data.",
    permissions: [
      "View",
      "Create",
      "Edit",
      "Delete",
      "Export",
    ],
  },

  {
    title: "Departments",
    description: "Manage departments and organizational structure.",
    permissions: [
      "View",
      "Create",
      "Edit",
      "Delete",
      "Export",
    ],
  },

  {
    title: "Projects",
    description: "Manage projects, assignments and project data.",
    permissions: [
      "View",
      "Create",
      "Edit",
      "Delete",
      "Assign",
      "Export",
    ],
  },

  {
    title: "Tasks",
    description: "Manage tasks and task assignments.",
    permissions: [
      "View",
      "Create",
      "Edit",
      "Delete",
      "Assign",
      "Export",
    ],
  },

  {
    title: "Attendance",
    description: "Manage attendance records and approvals.",
    permissions: [
      "View",
      "Approve",
      "Export",
    ],
  },

  {
    title: "Leave",
    description: "Manage leave requests and approvals.",
    permissions: [
      "View",
      "Approve",
      "Reject",
      "Export",
    ],
  },

  {
    title: "Reports",
    description: "Access and generate organization reports.",
    permissions: [
      "View",
      "Create",
      "Export",
    ],
  },

  {
    title: "Notifications",
    description: "Manage organization notifications.",
    permissions: [
      "View",
      "Create",
      "Delete",
    ],
  },

  {
    title: "Settings",
    description: "Manage organization configuration and settings.",
    permissions: [
      "View",
      "Edit",
    ],
  },
];