"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-semibold">
        Unable to load Reports
      </h2>

      <p className="text-muted-foreground">
        {error.message}
      </p>

      <Button onClick={reset}>
        Try Again
      </Button>
    </main>
  );
}