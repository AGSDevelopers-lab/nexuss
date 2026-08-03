export type RoleStatus =
  | "Active"
  | "Inactive";

export interface Role {
  id: string;
  name: string;
  description: string;
  users: number;
  permissions: number;
  status: RoleStatus;
}