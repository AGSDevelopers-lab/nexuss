export type RoleStatus =
  | "Active"
  | "Inactive";

export type RoleType =
  | "System"
  | "Custom";

export interface ModulePermission {
  access: boolean;
  actions: string[];
}

export type RolePermissions = Record<
  string,
  ModulePermission
>;

export interface Role {
  id: string;
  name: string;
  description: string;
  type: RoleType;
  users: number;
  status: RoleStatus;
  permissions: RolePermissions;
}