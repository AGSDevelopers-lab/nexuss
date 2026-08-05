"use client";

import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({
  error,
  reset,
}: ErrorProps) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4">

      <h2 className="text-2xl font-semibold">
        Unable to load Settings
      </h2>

      <p className="max-w-md text-center text-muted-foreground">
        {error.message ??
          "Something went wrong while loading the settings page."}
      </p>

      <Button onClick={reset}>
        Try Again
      </Button>

    </main>
  );
}