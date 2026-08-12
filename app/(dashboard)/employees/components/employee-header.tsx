import { UserPlus, Users } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EmployeeHeaderProps {
  title: string;

  description: string;

  onAddEmployee: () => void;
}

export function EmployeeHeader({
  title,
  description,
  onAddEmployee,
}: EmployeeHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Users className="h-6 w-6 text-primary" />

          <h1 className="text-3xl font-bold tracking-tight">
            {title}
          </h1>
        </div>

        <p className="max-w-2xl text-muted-foreground">
          {description}
        </p>
      </div>

      <Button
        type="button"
        onClick={onAddEmployee}
      >
        <UserPlus className="mr-2 h-4 w-4" />
        Add Employee
      </Button>
    </div>
  );
}