"use client";

import {
  CalendarDays,
  CreditCard,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type {
  Subscription,
} from "../types/subscription";

interface RenewalCardProps {
  subscription: Subscription;

  onToggleAutoRenew: (
    enabled: boolean,
  ) => void;

  onCancel: () => void;
}

export function RenewalCard({
  subscription,
  onToggleAutoRenew,
  onCancel,
}: RenewalCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Subscription Renewal
        </CardTitle>

        <p className="text-sm text-muted-foreground">
          Manage renewal preferences and upcoming billing.
        </p>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              Next Billing Date
            </div>

            <p className="mt-1 font-semibold">
              {subscription.nextBillingDate}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <CreditCard className="h-4 w-4" />
              Amount Due
            </div>

            <p className="mt-1 font-semibold">
              ₹
              {subscription.amountDue.toLocaleString(
                "en-IN",
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border p-4">
          <div>
            <p className="font-medium">
              Automatic Renewal
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              {subscription.status === "Cancelled"
                ? "Automatic renewal is disabled because the subscription is cancelled."
                : "Automatically renew the current subscription at the end of each billing period."}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-label="Automatic Renewal"
            aria-checked={
              subscription.autoRenew
            }
            disabled={subscription.status === "Cancelled"}
            onClick={() =>
              onToggleAutoRenew(
                !subscription.autoRenew,
              )
            }
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              subscription.autoRenew
                ? "bg-primary"
                : "bg-muted"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                subscription.autoRenew
                  ? "left-6"
                  : "left-1"
              }`}
            />
          </button>
        </div>

        <div className="flex justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={subscription.status === "Cancelled"}
            className="text-destructive hover:text-destructive"
            onClick={onCancel}
          >
            {subscription.status === "Cancelled"
              ? "Subscription Cancelled"
              : "Cancel Subscription"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}