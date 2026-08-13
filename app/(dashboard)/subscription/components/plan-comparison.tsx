import {
  Check,
  Crown,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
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

interface PlanComparisonProps {
  plans: SubscriptionPlan[];
  subscription: Subscription;
  onSelect: (
    plan: SubscriptionPlan,
  ) => void;
}

export function PlanComparison({
  plans,
  subscription,
  onSelect,
}: PlanComparisonProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">
          Available Plans
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Compare plans and choose the subscription that fits your organization.
        </p>
      </div>

      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        {plans.map((plan) => {
          const isCurrentPlan =
            plan.id ===
            subscription.planId;

          const isRecommended =
            plan.highlighted === true;

          const price =
            subscription.billingInterval ===
            "Monthly"
              ? plan.monthlyPrice
              : plan.yearlyPrice;

          return (
            <Card
              key={plan.id}
              className={
                isCurrentPlan
                  ? "relative flex h-full flex-col border-primary ring-2 ring-primary"
                  : "relative flex h-full flex-col"
              }
            >
              {isRecommended && (
                <div className="absolute -top-3 left-5 z-10">
                  <Badge>
                    <Crown className="mr-1 h-3 w-3" />
                    Recommended
                  </Badge>
                </div>
              )}

              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <CardTitle>
                      {plan.name}
                    </CardTitle>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {plan.description}
                    </p>
                  </div>

                  {isCurrentPlan && (
                    <Badge variant="secondary">
                      Current
                    </Badge>
                  )}
                </div>

                <div className="pt-3">
                  <span className="text-3xl font-bold">
                    ₹
                    {price.toLocaleString(
                      "en-IN",
                    )}
                  </span>

                  <span className="text-sm text-muted-foreground">
                    /
                    {subscription.billingInterval ===
                    "Monthly"
                      ? "month"
                      : "year"}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground">
                  Includes{" "}
                  {plan.includedSeats} seats
                </p>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col">
                <div className="flex-1 space-y-2">
                  {plan.features.map(
                    (feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                        <span>
                          {feature}
                        </span>
                      </div>
                    ),
                  )}
                </div>

                <Button
                  className="mt-6 w-full"
                  variant={
                    isCurrentPlan
                      ? "outline"
                      : "default"
                  }
                  disabled={isCurrentPlan}
                  onClick={() =>
                    onSelect(plan)
                  }
                >
                  {isCurrentPlan
                    ? "Current Plan"
                    : "Select Plan"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}