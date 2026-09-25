import {
  Clock3,
} from "lucide-react";

interface BusinessHoursHeaderProps {
  title: string;
  description: string;
}

export function BusinessHoursHeader({
  title,
  description,
}: BusinessHoursHeaderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Clock3 className="h-6 w-6 text-primary" />

        <h1 className="text-3xl font-bold tracking-tight">
          {title}
        </h1>
      </div>

      <p className="max-w-2xl text-muted-foreground">
        {description}
      </p>
    </div>
  );
}