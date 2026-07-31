import {
  ApprovalWorkflowCard,
  CarryForwardCard,
  LeavePolicyActions,
  LeavePolicyHeader,
  LeaveRulesCard,
  LeaveTypesCard,
} from "./components";

export default function LeavePolicyPage() {
  return (
    <main className="space-y-6">

      <LeavePolicyHeader
        title="Leave Policy"
        description="Manage leave types, approval workflows and organization-wide leave settings."
      />

      <LeaveTypesCard />

      <LeaveRulesCard />

      <CarryForwardCard />

      <ApprovalWorkflowCard />

      <LeavePolicyActions />

    </main>
  );
}