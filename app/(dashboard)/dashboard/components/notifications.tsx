import { notifications } from "../constants/notifications";
import { DashboardSection } from "./dashboard-section";
import { NotificationCard } from "./notification-item";

export function Notifications() {
  return (
    <DashboardSection
      title="Notifications"
      description="Latest alerts and reminders"
    >
      <div className="space-y-3">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
          />
        ))}
      </div>
    </DashboardSection>
  );
}