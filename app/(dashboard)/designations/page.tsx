import {
  DesignationHeader,
  DesignationTable,
  DesignationToolbar,
} from "./components";

export default function DesignationsPage() {
  return (
    <main className="space-y-6">
      <DesignationHeader
        title="Designations"
        description="Manage job titles, grades and organizational hierarchy."
      />

      <DesignationToolbar />

      <DesignationTable />
    </main>
  );
}