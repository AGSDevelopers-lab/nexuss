import {
  Clock3,
  UserCheck,
  UserMinus,
  UserX,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface AttendanceSummaryProps {
  present: number;
  late: number;
  onLeave: number;
  absent: number;
  overtimeHours: number;
  attendancePercentage: number;
}

export function AttendanceSummary({
  present,
  late,
  onLeave,
  absent,
  overtimeHours,
  attendancePercentage,
}: AttendanceSummaryProps) {
  const cards = [
    {
      label: "Present Today",
      value: present,
      icon: UserCheck,
      description: `${attendancePercentage}% attendance`,
      iconClass:
        "bg-green-500/10 text-green-500",
    },
    {
      label: "Late Arrivals",
      value: late,
      icon: Clock3,
      description: "Needs attention",
      iconClass:
        "bg-yellow-500/10 text-yellow-500",
    },
    {
      label: "On Leave",
      value: onLeave,
      icon: UserMinus,
      description: "Approved leave",
      iconClass:
        "bg-blue-500/10 text-blue-500",
    },
    {
      label: "Absent",
      value: absent,
      icon: UserX,
      description: "No attendance",
      iconClass:
        "bg-red-500/10 text-red-500",
    },
    {
      label: "Overtime",
      value: `${overtimeHours}h`,
      icon: Clock3,
      description: "Total overtime",
      iconClass:
        "bg-primary/10 text-primary",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card key={card.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {card.label}
                  </p>

                  <p className="mt-1 text-2xl font-bold">
                    {card.value}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {card.description}
                  </p>
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${card.iconClass}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}