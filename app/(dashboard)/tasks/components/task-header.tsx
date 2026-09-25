interface TaskHeaderProps {
  title: string;
  description: string;
}

export function TaskHeader({
  title,
  description,
}: TaskHeaderProps) {
  return (
    <div className="space-y-1">
      <h1 className="text-2xl font-semibold tracking-tight">
        {title}
      </h1>

      <p className="text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}