import type { PendingApproval } from "../types/dashboard";

interface ApprovalItemProps {
  approval: PendingApproval;
}

const statusClasses = {
  leave: "bg-amber-500/10 text-amber-500",
  attendance: "bg-blue-500/10 text-blue-500",
  expense: "bg-emerald-500/10 text-emerald-500",
};

export function ApprovalItem({
  approval,
}: ApprovalItemProps) {
  const Icon = approval.icon;

  return (
    <div className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-accent/40">
      <div className="flex items-center gap-4">
        <div
          className={`rounded-lg p-2 ${
            statusClasses[approval.status]
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div>
          <p className="text-sm font-medium">
            {approval.title}
          </p>

          <p className="text-xs text-muted-foreground">
            {approval.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}