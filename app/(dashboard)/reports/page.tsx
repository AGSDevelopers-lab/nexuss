import {
  ReportHeader,
  ReportToolbar,
  ReportTable,
} from "./components";

export default function ReportsPage() {
  return (
    <main className="space-y-6">
      <ReportHeader
        title="Reports"
        description="Generate and manage HR analytics, attendance, leave and employee reports."
      />

      <ReportToolbar />

      <ReportTable />
    </main>
  );
}