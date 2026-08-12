import {
  Building2,
} from "lucide-react";

interface CompanyHeaderProps {
  title: string;
  description: string;
}

export function CompanyHeader({
  title,
  description,
}: CompanyHeaderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Building2 className="h-6 w-6 text-primary" />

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