"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

import { pendingApprovals } from "../constants/pending-approvals";
import { ApprovalItem } from "./approval-item";
import { DashboardSection } from "./dashboard-section";

export function PendingApprovals() {
  return (
    <DashboardSection
      title="Pending Approvals"
      description="Items awaiting your action"
      action={
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href="/leave" />}
        >
          View All
        </Button>
      }
    >
      <div className="space-y-3">
        {pendingApprovals.map((approval) => (
          <ApprovalItem
            key={approval.id}
            approval={approval}
          />
        ))}
      </div>
    </DashboardSection>
  );
}