import { todaysSnapshot } from "../constants/todays-snapshot";
import { DashboardSection } from "./dashboard-section";

export function TodaysSnapshot() {
  return (
    <DashboardSection
      title="Today's Snapshot"
      description="Current workforce status"
    >
      <div className="space-y-3">
        {todaysSnapshot.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-muted p-2">
                  <Icon className={`h-4 w-4 ${item.color}`} />
                </div>

                <span className="text-sm font-medium">
                  {item.label}
                </span>
              </div>

              <span className="text-lg font-semibold">
                {item.value}
              </span>
            </div>
          );
        })}
      </div>
    </DashboardSection>
  );
}