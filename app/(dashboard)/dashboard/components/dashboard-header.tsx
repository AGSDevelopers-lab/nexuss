import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  currentDate: string;
}

export function DashboardHeader({
  currentDate,
}: DashboardHeaderProps) {
  return (
    <section className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-2">
        <p className="text-sm font-medium text-primary">
          Welcome back !
        </p>

        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h1>

        <p className="text-muted-foreground">
          Monitor your workforce, attendance, projects and leave
          management from one place.
        </p>

        <p className="text-sm text-muted-foreground">
          {currentDate}
        </p>
      </div>

      <Button
        size="lg"
        className="gap-2 rounded-xl"
      >
        <Plus className="h-4 w-4" />
        Add Employee
      </Button>
    </section>
  );
}