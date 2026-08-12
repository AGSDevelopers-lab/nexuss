import {
  BriefcaseBusiness,
  Building2,
  UserCheck,
  Users,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface DesignationSummaryProps {
  total: number;
  active: number;
  employees: number;
  departments: number;
}

export function DesignationSummary({
  total,
  active,
  employees,
  departments,
}: DesignationSummaryProps) {
  const items = [
    {
      label: "Total Designations",
      value: total,
      description: "Defined job titles",
      icon: BriefcaseBusiness,
      className:
        "bg-primary/10 text-primary",
    },
    {
      label: "Active",
      value: active,
      description: "Currently in use",
      icon: UserCheck,
      className:
        "bg-green-500/10 text-green-500",
    },
    {
      label: "Employees",
      value: employees,
      description: "Assigned employees",
      icon: Users,
      className:
        "bg-blue-500/10 text-blue-500",
    },
    {
      label: "Departments",
      value: departments,
      description: "Departments represented",
      icon: Building2,
      className:
        "bg-orange-500/10 text-orange-500",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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