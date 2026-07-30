import { quickActions } from "../constants/quick-actions";
import { DashboardSection } from "./dashboard-section";
import { QuickActionCard } from "./quick-action-card";

export function QuickActions() {
  return (
    <DashboardSection
      title="Quick Actions"
      description="Frequently used shortcuts"
    >
      <div className="space-y-3">
        {quickActions.map((action) => (
          <QuickActionCard
            key={action.id}
            action={action}
          />
        ))}
      </div>
    </DashboardSection>
  );
}