import { leaveBalance } from "../constants/leave-balance";
import { DashboardSection } from "./dashboard-section";

export function LeaveBalanceSummary() {
  return (
    <DashboardSection
      title="Leave Balance Summary"
      description="Available leave balance"
    >
      <div className="space-y-3">
        {leaveBalance.map((leave) => (
          <div
            key={leave.id}
            className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
          >
            <div className="flex items-center gap-3">
              <div
                className={`h-3 w-3 rounded-full ${leave.color}`}
              />

              <div>
                <p className="text-sm font-medium">
                  {leave.label}
                </p>

                <p className="text-xs text-muted-foreground">
                  Remaining
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-lg font-semibold">
                {leave.remaining}
              </p>

              <p className="text-xs text-muted-foreground">
                of {leave.total} days
              </p>
            </div>
          </div>
        ))}
      </div>
    </DashboardSection>
  );
}