import {
  RolesHeader,
  RolesToolbar,
  RolesTable,
} from "./components";

export default function RolesPage() {
  return (
    <main className="space-y-6">
      <RolesHeader
        title="Roles & Permissions"
        description="Manage user roles and define access permissions across the organization."
      />

      <RolesToolbar />

      <RolesTable />
    </main>
  );
}