import {
  AddHolidayDialog,
  HolidayCalendarHeader,
  HolidayToolbar,
  HolidaysTable,
} from "./components";

export default function HolidayCalendarPage() {
  return (
    <main className="space-y-6">
      <HolidayCalendarHeader
        title="Holiday Calendar"
        description="Manage organization holidays, observances and company-wide events."
      />

      <HolidayToolbar />

      <HolidaysTable />

      <AddHolidayDialog />
    </main>
  );
}