interface ProjectHeaderProps {
  title: string;
  description: string;
}

export function ProjectHeader({
  title,
  description,
}: ProjectHeaderProps) {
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