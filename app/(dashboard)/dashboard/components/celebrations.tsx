import { CalendarHeart } from "lucide-react";

import { celebrations } from "../constants/celebrations";
import { CelebrationItem } from "./celebration-item";
import { DashboardSection } from "./dashboard-section";

export function Celebrations() {
  return (
    <DashboardSection
      title="Celebrations Today"
      description="Birthdays & Work Anniversaries"
      action={<CalendarHeart className="h-5 w-5 text-primary" />}
    >
      {celebrations.length === 0 ? (
        <div className="flex h-36 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
          No celebrations today.
        </div>
      ) : (
        <div className="space-y-4">
          {celebrations.map((celebration) => (
            <CelebrationItem
              key={celebration.id}
              celebration={celebration}
            />
          ))}
        </div>
      )}
    </DashboardSection>
  );
}