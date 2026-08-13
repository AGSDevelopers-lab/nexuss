import type {
  Role,
  RolePermissions,
} from "../types/role";

function createPermissions(
  values: Record<string, string[]>,
): RolePermissions {
  const result: RolePermissions = {};

  Object.entries(values).forEach(
    ([module, actions]) => {
      result[module] = {
        access: actions.length > 0,
        actions: [...actions],
      };
    },
  );

  return result;
}

export const roles: Role[] = [
  {
    id: "1",
    name: "Super Admin",
    description:
      "Full platform access across all modules.",
    type: "System",
    users: 2,
    status: "Active",

    permissions: createPermissions({
      Dashboard: ["View"],

      Employees: [
        "View",
        "Create",
        "Edit",
        "Delete",
        "Export",
      ],

      Departments: [
        "View",
        "Create",
        "Edit",
        "Delete",
        "Export",
      ],

      Projects: [
        "View",
        "Create",
        "Edit",
        "Delete",
        "Assign",
        "Export",
      ],

      Tasks: [
        "View",
        "Create",
        "Edit",
        "Delete",
        "Assign",
        "Export",
      ],

      Attendance: [
        "View",
        "Approve",
        "Export",
      ],

      Leave: [
        "View",
        "Approve",
        "Reject",
        "Export",
      ],

      Reports: [
        "View",
        "Create",
        "Export",
      ],

      Notifications: [
        "View",
        "Create",
        "Delete",
      ],

      Settings: [
        "View",
        "Edit",
      ],
    }),
  },

  {
    id: "2",
    name: "HR Manager",
    description:
      "Manage employees and HR operations.",
    type: "System",
    users: 5,
    status: "Active",

    permissions: createPermissions({
      Dashboard: ["View"],

      Employees: [
        "View",
        "Create",
        "Edit",
        "Export",
      ],

      Departments: [
        "View",
        "Edit",
      ],

      Attendance: [
        "View",
        "Approve",
        "Export",
      ],

      Leave: [
        "View",
        "Approve",
        "Reject",
        "Export",
      ],

      Reports: [
        "View",
        "Create",
        "Export",
      ],

      Notifications: [
        "View",
        "Create",
      ],
    }),
  },

  {
    id: "3",
    name: "Department Manager",
    description:
      "Manage department resources and assigned work.",
    type: "System",
    users: 11,
    status: "Active",

    permissions: createPermissions({
      Dashboard: ["View"],

      Employees: [
        "View",
      ],

      Departments: [
        "View",
      ],

      Projects: [
        "View",
        "Edit",
        "Assign",
      ],

      Tasks: [
        "View",
        "Create",
        "Edit",
        "Assign",
      ],

      Attendance: [
        "View",
        "Approve",
      ],

      Leave: [
        "View",
        "Approve",
        "Reject",
      ],

      Reports: [
        "View",
        "Export",
      ],

      Notifications: [
        "View",
      ],
    }),
  },

  {
    id: "4",
    name: "Employee",
    description:
      "Standard employee access.",
    type: "System",
    users: 231,
    status: "Active",

    permissions: createPermissions({
      Dashboard: ["View"],

      Employees: [
        "View",
      ],

      Projects: [
        "View",
      ],

      Tasks: [
        "View",
        "Edit",
      ],

      Attendance: [
        "View",
      ],

      Leave: [
        "View",
      ],

      Notifications: [
        "View",
      ],
    }),
  },

  {
    id: "5",
    name: "Project Coordinator",
    description:
      "Coordinate projects, assignments and task delivery.",
    type: "Custom",
    users: 8,
    status: "Active",

    permissions: createPermissions({
      Dashboard: ["View"],

      Projects: [
        "View",
        "Create",
        "Edit",
        "Assign",
        "Export",
      ],

      Tasks: [
        "View",
        "Create",
        "Edit",
        "Assign",
        "Export",
      ],

      Reports: [
        "View",
        "Export",
      ],

      Notifications: [
        "View",
        "Create",
      ],
    }),
  },
];