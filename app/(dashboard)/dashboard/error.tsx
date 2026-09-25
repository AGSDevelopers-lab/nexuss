"use client";

import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function DashboardError({
  error,
  reset,
}: ErrorProps) {
  console.error(error);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-2xl font-semibold">
        Something went wrong
      </h2>

      <p className="max-w-md text-muted-foreground">
        An unexpected error occurred while loading the dashboard.
      </p>

      <Button onClick={reset}>
        Try Again
      </Button>
    </div>
  );
}