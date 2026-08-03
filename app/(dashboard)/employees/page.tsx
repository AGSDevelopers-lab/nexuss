import {
  EmployeeHeader,
  EmployeeTable,
  EmployeeToolbar,
} from "./components";

export default function EmployeesPage() {
  return (
    <main className="space-y-6">
      <EmployeeHeader
        title="Employees"
        description="Manage employee records, employment information and reporting structure."
      />

      <EmployeeToolbar />

      <EmployeeTable />
    </main>
  );
}