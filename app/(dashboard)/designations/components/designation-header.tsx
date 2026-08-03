interface DesignationHeaderProps {
  title: string;
  description: string;
}

export function DesignationHeader({
  title,
  description,
}: DesignationHeaderProps) {
  return (
    <div className="space-y-2">
      <h1 className="text-3xl font-bold tracking-tight">
        {title}
      </h1>

      <p className="text-muted-foreground">
        {description}
      </p>
    </div>
  );
}