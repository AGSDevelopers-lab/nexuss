import {
  CalendarDays,
  Check,
  CreditCard,
  Users,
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
  SubscriptionPlan,
  Subscription,
} from "../types/subscription";

interface CurrentPlanCardProps {
  plan: SubscriptionPlan;
  subscription: Subscription;
  onUpgrade: () => void;
}

export function CurrentPlanCard({
  plan,
  subscription,
  onUpgrade,
}: CurrentPlanCardProps) {
  const price =
    subscription.billingInterval ===
    "Monthly"
      ? plan.monthlyPrice
      : plan.yearlyPrice;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>
              Current Plan
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Your organization&apos;s active subscription.
            </p>
          </div>

          <Badge>
            {subscription.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-2xl font-bold">
                  {plan.name}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              <div className="text-right">
                <p className="text-2xl font-bold">
                  ₹{price.toLocaleString("en-IN")}
                </p>

                <p className="text-xs text-muted-foreground">
                  /{subscription.billingInterval === "Monthly"
                    ? "month"
                    : "year"}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <Info
                icon={Users}
                label="Seats"
                value={`${subscription.seatsUsed} / ${subscription.seatsPurchased}`}
              />

              <Info
                icon={CalendarDays}
                label="Renewal"
                value={subscription.nextBillingDate}
              />

              <Info
                icon={CreditCard}
                label="Payment"
                value={
                  subscription.paymentMethod
                    ? `${subscription.paymentMethod.type} •••• ${subscription.paymentMethod.lastFour}`
                    : "Not configured"
                }
              />
            </div>
          </div>

          <div className="rounded-xl border bg-muted/20 p-5">
            <p className="font-semibold">
              Included in your plan
            </p>

            <div className="mt-3 space-y-2">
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
              className="mt-5 w-full"
              onClick={onUpgrade}
            >
              Upgrade / Change Plan
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Info({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border p-3">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-4 w-4" />
        {label}
      </div>

      <p className="mt-1 text-sm font-semibold">
        {value}
      </p>
    </div>
  );
}