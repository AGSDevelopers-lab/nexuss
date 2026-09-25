import {
  Clock3,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface EmployeeSummaryProps {
  total: number;

  active: number;

  probation: number;

  notice: number;

  inactive: number;
}

export function EmployeeSummary({
  total,
  active,
  probation,
  notice,
  inactive,
}: EmployeeSummaryProps) {
  const items = [
    {
      label: "Total Employees",
      value: total,
      description: "All employee records",
      icon: Users,
      className:
        "bg-primary/10 text-primary",
    },

    {
      label: "Active",
      value: active,
      description: "Currently working",
      icon: UserCheck,
      className:
        "bg-green-500/10 text-green-500",
    },

    {
      label: "Probation",
      value: probation,
      description: "Under probation",
      icon: UserPlus,
      className:
        "bg-yellow-500/10 text-yellow-500",
    },

    {
      label: "Notice Period",
      value: notice,
      description: "Employees exiting",
      icon: Clock3,
      className:
        "bg-orange-500/10 text-orange-500",
    },

    {
      label: "Inactive",
      value: inactive,
      description: "Inactive records",
      icon: UserMinus,
      className:
        "bg-red-500/10 text-red-500",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Card key={item.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {item.label}
                  </p>

                  <p className="mt-1 text-2xl font-bold">
                    {item.value}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.className}`}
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