import type { UpcomingEvent } from "../types/dashboard";

interface EventItemProps {
  event: UpcomingEvent;
}

const typeStyles = {
  holiday: "bg-emerald-500/10 text-emerald-500",
  leave: "bg-amber-500/10 text-amber-500",
  birthday: "bg-pink-500/10 text-pink-500",
  meeting: "bg-blue-500/10 text-blue-500",
};

export function EventItem({
  event,
}: EventItemProps) {
  const Icon = event.icon;

  return (
    <div className="flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-accent/40">
      <div className={`rounded-lg p-2 ${typeStyles[event.type]}`}>
        <Icon className="h-5 w-5" />
      </div>

      <div className="flex-1">
        <p className="text-sm font-medium">
          {event.title}
        </p>

        <p className="text-xs text-muted-foreground">
          {event.date}
        </p>
      </div>
    </div>
  );
}