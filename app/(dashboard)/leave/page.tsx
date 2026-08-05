import {
  LeaveHeader,
  LeaveTable,
  LeaveToolbar,
} from "./components";

export default function LeavePage() {
  return (
    <main className="space-y-6">
      <LeaveHeader
        title="Leave Management"
        description="Manage employee leave requests, approvals and balances."
      />

      <LeaveToolbar />

      <LeaveTable />
    </main>
  );
}