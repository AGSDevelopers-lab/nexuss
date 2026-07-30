import type { NotificationItem } from "../types/dashboard";

interface NotificationCardProps {
  notification: NotificationItem;
}

export function NotificationCard({
  notification,
}: NotificationCardProps) {
  const Icon = notification.icon;

  return (
    <div className="flex items-center gap-4 rounded-xl border p-4 transition-colors hover:bg-accent/40">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full ${notification.color}`}
      >
        <Icon className="h-5 w-5" />
      </div>

      <div className="flex-1">
        <p className="font-medium">
          {notification.title}
        </p>

        <p className="text-sm text-muted-foreground">
          {notification.description}
        </p>
      </div>
    </div>
  );
}