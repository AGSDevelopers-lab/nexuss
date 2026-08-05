import {
  AttendanceHeader,
  AttendanceToolbar,
  AttendanceTable,
} from "./components";

export default function AttendancePage() {
  return (
    <main className="space-y-6">
      <AttendanceHeader
        title="Attendance"
        description="Monitor employee attendance, working hours and daily check-ins."
      />

      <AttendanceToolbar />

      <AttendanceTable />
    </main>
  );
}