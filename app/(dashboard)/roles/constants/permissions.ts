export interface PermissionGroup {
  title: string;
  permissions: string[];
}

export const permissionGroups: PermissionGroup[] = [
  {
    title: "Dashboard",
    permissions: ["View"],
  },

  {
    title: "Employees",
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
    permissions: [
      "View",
      "Approve",
      "Export",
    ],
  },

  {
    title: "Leave",
    permissions: [
      "View",
      "Approve",
      "Reject",
      "Export",
    ],
  },

  {
    title: "Reports",
    permissions: [
      "View",
      "Create",
      "Export",
    ],
  },

  {
    title: "Notifications",
    permissions: [
      "View",
      "Create",
      "Delete",
    ],
  },

  {
    title: "Settings",
    permissions: [
      "View",
      "Edit",
    ],
  },
];