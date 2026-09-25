import {
  CalendarClock,
  CheckCircle2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type {
  Subscription,
} from "../types/subscription";

interface TrialManagementCardProps {
  subscription: Subscription;
}

export function TrialManagementCard({
  subscription,
}: TrialManagementCardProps) {
  const isTrial =
    subscription.status ===
    "Trial";

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Trial Management
        </CardTitle>

        <p className="text-sm text-muted-foreground">
          Monitor trial status and conversion timing.
        </p>
      </CardHeader>

      <CardContent>
        {isTrial ? (
          <div className="rounded-xl border p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <CalendarClock className="mt-0.5 h-5 w-5 text-primary" />

                <div>
                  <p className="font-semibold">
                    Trial is active
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Your trial ends on{" "}
                    {subscription.trialEndsAt}.
                  </p>
                </div>
              </div>

              <Badge>
                Trial
              </Badge>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              Choose a paid plan before the trial expires to continue service without interruption.
            </p>
          </div>
        ) : (
          <div className="flex items-start gap-3 rounded-xl border bg-muted/20 p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" />

            <div>
              <p className="font-semibold">
                No active trial
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                The organization is currently subscribed to a paid plan.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}