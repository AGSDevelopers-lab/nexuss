import type { Role } from "../types/role";

export const roles: Role[] = [
  {
    id: "1",
    name: "Super Admin",
    description: "Full platform access",
    users: 2,
    permissions: 52,
    status: "Active",
  },
  {
    id: "2",
    name: "HR Manager",
    description: "Manage employees and HR operations",
    users: 5,
    permissions: 42,
    status: "Active",
  },
  {
    id: "3",
    name: "Department Manager",
    description: "Manage department resources",
    users: 11,
    permissions: 29,
    status: "Active",
  },
  {
    id: "4",
    name: "Employee",
    description: "Standard employee access",
    users: 231,
    permissions: 12,
    status: "Active",
  },
];