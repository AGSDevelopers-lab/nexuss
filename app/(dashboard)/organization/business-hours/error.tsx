"use client";

import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({
  error,
  reset,
}: ErrorProps) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <AlertTriangle className="h-12 w-12 text-destructive" />

        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">
            Something went wrong
          </h2>

          <p className="text-sm text-muted-foreground">
            {error.message ||
              "An unexpected error occurred while loading the business hours settings."}
          </p>
        </div>

        <Button onClick={reset}>
          Try Again
        </Button>
      </div>
    </main>
  );
}