import {
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  Users,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

interface LeaveSummaryProps {
  pending: number;

  approved: number;

  onLeave: number;

  totalDays: number;
}

export function LeaveSummary({
  pending,
  approved,
  onLeave,
  totalDays,
}: LeaveSummaryProps) {
  const cards = [
    {
      label: "Pending Requests",
      value: pending,
      description: "Require your action",
      icon: CalendarClock,
      iconClass:
        "bg-orange-500/10 text-orange-500",
    },

    {
      label: "Approved This Month",
      value: approved,
      description: "Approved requests",
      icon: CalendarCheck,
      iconClass:
        "bg-green-500/10 text-green-500",
    },

    {
      label: "Employees on Leave",
      value: onLeave,
      description: "Currently away",
      icon: Users,
      iconClass:
        "bg-blue-500/10 text-blue-500",
    },

    {
      label: "Leave Days",
      value: totalDays,
      description: "Used this month",
      icon: CalendarDays,
      iconClass:
        "bg-primary/10 text-primary",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card key={card.label}>
            <CardContent className="flex items-center gap-4 p-5">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconClass}`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">
                  {card.label}
                </p>

                <p className="mt-1 text-2xl font-bold">
                  {card.value}
                </p>

                <p className="text-xs text-muted-foreground">
                  {card.description}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}