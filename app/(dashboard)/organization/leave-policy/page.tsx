"use client";

import { toast } from "sonner";

import {
  ApprovalWorkflowCard,
  CarryForwardCard,
  LeavePolicyActions,
  LeavePolicyHeader,
  LeaveRulesCard,
  LeaveTypesCard,
} from "./components";

export default function LeavePolicyPage() {
  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    toast.success("Leave policy saved locally.");
  };

  return (
    <div className="space-y-6">
      <LeavePolicyHeader
        title="Leave Policy"
        description="Manage leave types, approval workflows and organization-wide leave settings."
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <LeaveTypesCard />

        <LeaveRulesCard />

        <CarryForwardCard />

        <ApprovalWorkflowCard />

        <LeavePolicyActions />
      </form>
    </div>
  );
}