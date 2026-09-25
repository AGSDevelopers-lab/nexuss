"use client";

import {
  Minus,
  Plus,
  Users,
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
  SubscriptionPlan,
} from "../types/subscription";

interface SeatManagementCardProps {
  subscription: Subscription;
  plan: SubscriptionPlan;
  onChange: (
    seats: number,
  ) => void;
}

export function SeatManagementCard({
  subscription,
  plan,
  onChange,
}: SeatManagementCardProps) {
  const additionalSeats =
    Math.max(
      0,
      subscription.seatsPurchased -
        plan.includedSeats,
    );

  const additionalCost =
    additionalSeats *
    plan.additionalSeatPrice;

  const utilization =
    Math.min(
      100,
      Math.round(
        (subscription.seatsUsed /
          subscription.seatsPurchased) *
          100,
      ),
    );

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Seat Management
        </CardTitle>

        <p className="text-sm text-muted-foreground">
          Control the number of employee seats included in your subscription.
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex items-center justify-between rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="h-5 w-5" />
            </div>

            <div>
              <p className="font-semibold">
                {subscription.seatsUsed} seats in use
              </p>

              <p className="text-sm text-muted-foreground">
                {subscription.seatsPurchased} seats purchased
              </p>
            </div>
          </div>

          <span className="text-sm font-semibold">
            {utilization}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{
              width: `${utilization}%`,
            }}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium">
              Purchased Seats
            </p>

            <p className="text-xs text-muted-foreground">
              {plan.includedSeats} included in your plan.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              disabled={
                subscription.seatsPurchased <=
                Math.max(
                  plan.includedSeats,
                  subscription.seatsUsed,
                )
              }
              onClick={() =>
                onChange(
                  subscription.seatsPurchased -
                    1,
                )
              }
            >
              <Minus className="h-4 w-4" />
            </Button>

            <div className="flex h-10 min-w-20 items-center justify-center rounded-md border px-3 text-sm font-semibold">
              {subscription.seatsPurchased}
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() =>
                onChange(
                  subscription.seatsPurchased +
                    1,
                )
              }
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="rounded-lg bg-muted/30 p-4">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span>
              Additional seat cost
            </span>

            <span className="font-semibold">
              ₹
              {additionalCost.toLocaleString(
                "en-IN",
              )}
            </span>
          </div>

          <p className="mt-1 text-xs text-muted-foreground">
            ₹
            {plan.additionalSeatPrice.toLocaleString(
              "en-IN",
            )}{" "}
            per additional seat.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}