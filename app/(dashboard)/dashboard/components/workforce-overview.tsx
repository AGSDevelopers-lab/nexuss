import { workforceMetrics } from "../constants/workforce-overview";
import { DashboardSection } from "./dashboard-section";
import { WorkforceMetricCard } from "./workforce-metric-card";

export function WorkforceOverview() {
  return (
    <DashboardSection
      title="Workforce Overview"
      description="Organization snapshot"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {workforceMetrics.map((metric) => (
          <WorkforceMetricCard
            key={metric.id}
            metric={metric}
          />
        ))}
      </div>
    </DashboardSection>
  );
}