"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-2xl font-semibold">
        Unable to load Attendance Policy
      </h2>

      <p className="max-w-md text-muted-foreground">
        Something went wrong while loading the attendance policy settings.
        Please try again.
      </p>

      <Button onClick={reset}>
        Try Again
      </Button>
    </main>
  );
}