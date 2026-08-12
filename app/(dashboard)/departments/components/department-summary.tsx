import {
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  Users,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface DepartmentSummaryProps {
  departments: number;

  employees: number;

  projects: number;

  budget: number;
}

export function DepartmentSummary({
  departments,
  employees,
  projects,
  budget,
}: DepartmentSummaryProps) {
  const items = [
    {
      label: "Total Departments",
      value: departments,
      icon: Building2,
      description: "Organization units",
      className:
        "bg-primary/10 text-primary",
    },
    {
      label: "Total Employees",
      value: employees,
      icon: Users,
      description: "Across departments",
      className:
        "bg-blue-500/10 text-blue-500",
    },
    {
      label: "Active Projects",
      value: projects,
      icon: BriefcaseBusiness,
      description: "Assigned projects",
      className:
        "bg-green-500/10 text-green-500",
    },
    {
      label: "Department Budget",
      value: `₹${budget.toLocaleString("en-IN")}`,
      icon: CircleDollarSign,
      description: "Allocated budget",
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
              <div className="flex items-start justify-between gap-4">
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