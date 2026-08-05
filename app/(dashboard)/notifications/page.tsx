import {
  NotificationHeader,
  NotificationToolbar,
  NotificationTable,
} from "./components";

export default function NotificationsPage() {
  return (
    <main className="space-y-6">
      <NotificationHeader
        title="Notifications"
        description="View and manage system notifications, reminders and alerts."
      />

      <NotificationToolbar />

      <NotificationTable />
    </main>
  );
}