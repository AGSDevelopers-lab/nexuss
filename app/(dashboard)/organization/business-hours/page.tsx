import {
  AttendanceRulesCard,
  BreakPolicyCard,
  BusinessHoursActions,
  BusinessHoursHeader,
  OfficeHoursCard,
  WorkingDaysCard,
} from "./components";

export default function BusinessHoursPage() {
  return (
    <main className="space-y-6">
      <BusinessHoursHeader
        title="Business Hours"
        description="Configure your organization's working schedule and attendance rules."
      />

      <WorkingDaysCard />

      <OfficeHoursCard />

      <AttendanceRulesCard />

      <BreakPolicyCard />

      <BusinessHoursActions />
    </main>
  );
}