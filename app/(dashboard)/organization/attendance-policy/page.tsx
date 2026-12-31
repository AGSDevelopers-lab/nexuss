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
    <div className="space-y-6">
      <AttendancePolicyHeader
        title="Attendance Policy"
        description="Configure attendance tracking, timing rules, security restrictions and overtime policies."
      />

      <AttendanceModesCard />

      <AttendanceRulesCard />

      <SecuritySettingsCard />

      <OvertimeSettingsCard />

      <AttendancePolicyActions />
    </div>
  );
}