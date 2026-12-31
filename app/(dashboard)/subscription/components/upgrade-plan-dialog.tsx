"use client";

import {
  useState,
} from "react";

import {
  ArrowUpRight,
  Check,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type {
  BillingInterval,
  Subscription,
  SubscriptionPlan,
} from "../types/subscription";

interface UpgradePlanDialogProps {
  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;

  plans: SubscriptionPlan[];

  subscription: Subscription;

  selectedPlan: SubscriptionPlan | null;

  onConfirm: (
    plan: SubscriptionPlan,
    billingInterval: BillingInterval,
  ) => void;
}

export function UpgradePlanDialog(props: UpgradePlanDialogProps) {
  return (
    <UpgradePlanDialogInner
      key={
        props.open
          ? `${props.selectedPlan?.id ?? "empty"}-${props.subscription.billingInterval}`
          : "closed"
      }
      {...props}
    />
  );
}

function UpgradePlanDialogInner({
  open,
  onOpenChange,
  plans,
  subscription,
  selectedPlan,
  onConfirm,
}: UpgradePlanDialogProps) {
  const [billingInterval, setBillingInterval] =
    useState<BillingInterval>(
      subscription.billingInterval,
    );

  if (!selectedPlan) {
    return null;
  }

  const price =
    billingInterval === "Monthly"
      ? selectedPlan.monthlyPrice
      : selectedPlan.yearlyPrice;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Change Subscription Plan
          </DialogTitle>

          <DialogDescription>
            Review your new plan and billing interval before confirming the change.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="rounded-xl border p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xl font-bold">
                  {selectedPlan.name}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedPlan.description}
                </p>
              </div>

              <Badge>
                New Plan
              </Badge>
            </div>

            <div className="mt-4 flex items-end gap-1">
              <span className="text-3xl font-bold">
                ₹
                {price.toLocaleString(
                  "en-IN",
                )}
              </span>

              <span className="pb-1 text-sm text-muted-foreground">
                /
                {billingInterval ===
                "Monthly"
                  ? "month"
                  : "year"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-lg border p-1">
            {(
              [
                "Monthly",
                "Yearly",
              ] as BillingInterval[]
            ).map((interval) => (
              <button
                key={interval}
                type="button"
                onClick={() =>
                  setBillingInterval(
                    interval,
                  )
                }
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  billingInterval ===
                  interval
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                {interval}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {selectedPlan.features.map(
              (feature) => (
                <div
                  key={feature}
                  className="flex gap-2 text-sm"
                >
                  <Check className="mt-0.5 h-4 w-4 text-primary" />

                  <span>{feature}</span>
                </div>
              ),
            )}
          </div>

          <div className="rounded-lg bg-muted/30 p-4">
            <div className="flex items-center justify-between text-sm">
              <span>
                Current plan
              </span>

              <span className="font-medium">
                {
                  plans.find(
                    (plan) =>
                      plan.id ===
                      subscription.planId,
                  )?.name
                }
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between text-sm">
              <span>
                New billing amount
              </span>

              <span className="font-semibold">
                ₹
                {price.toLocaleString(
                  "en-IN",
                )}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() =>
              onOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button
            onClick={() =>
              onConfirm(
                selectedPlan,
                billingInterval,
              )
            }
          >
            Confirm Plan Change
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}