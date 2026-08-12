export type RoleStatus =
  | "Active"
  | "Inactive";

export type RoleType =
  | "System"
  | "Custom";

export interface Role {
  id: string;
  name: string;
  description: string;
  type: RoleType;
  users: number;
  status: RoleStatus;
  permissions: Record<string, string[]>;
}