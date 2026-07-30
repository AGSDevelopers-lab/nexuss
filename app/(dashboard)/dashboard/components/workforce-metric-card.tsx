import type { WorkforceMetric } from "../types/dashboard";

interface WorkforceMetricCardProps {
  metric: WorkforceMetric;
}

export function WorkforceMetricCard({
  metric,
}: WorkforceMetricCardProps) {
  const Icon = metric.icon;

  return (
    <div className="rounded-xl border p-4 transition-colors hover:bg-accent/40">
      <div className="mb-3 flex items-center justify-between">
        <Icon className="h-5 w-5 text-primary" />

        <span className="text-2xl font-bold">
          {metric.value}
        </span>
      </div>

      <p className="text-sm text-muted-foreground">
        {metric.label}
      </p>
    </div>
  );
}