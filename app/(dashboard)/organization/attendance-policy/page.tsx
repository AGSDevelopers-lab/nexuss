import {
  AttendanceModesCard,
  AttendancePolicyActions,
  AttendancePolicyHeader,
  AttendanceRulesCard,
  OvertimeSettingsCard,
  SecuritySettingsCard,
} from "./components";

export default function AttendancePolicyPage() {
  return (
    <main className="space-y-6">
      <AttendancePolicyHeader
        title="Attendance Policy"
        description="Configure attendance tracking, security and overtime policies."
      />

      <AttendanceModesCard />

      <AttendanceRulesCard />

      <SecuritySettingsCard />

      <OvertimeSettingsCard />

      <AttendancePolicyActions />
    </main>
  );
}