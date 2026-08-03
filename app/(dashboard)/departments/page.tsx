import {
  DepartmentsHeader,
  DepartmentsTable,
  DepartmentsToolbar,
} from "./components";

export default function DepartmentsPage() {
  return (
    <main className="space-y-6">
      <DepartmentsHeader
        title="Departments"
        description="Manage organizational departments and reporting structure."
      />

      <DepartmentsToolbar />

      <DepartmentsTable />
    </main>
  );
}