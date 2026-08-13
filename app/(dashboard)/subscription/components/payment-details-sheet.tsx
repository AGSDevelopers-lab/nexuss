"use client";

import {
  CalendarDays,
  CreditCard,
  FileText,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import type {
  Payment,
} from "../types/subscription";

interface PaymentDetailsSheetProps {
  payment: Payment | null;
  open: boolean;
  onOpenChange: (
    open: boolean,
  ) => void;
}

export function PaymentDetailsSheet({
  payment,
  open,
  onOpenChange,
}: PaymentDetailsSheetProps) {
  if (!payment) {
    return null;
  }

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>
            Payment Details
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-5 px-4 pb-8">
          <div className="rounded-xl border p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">
                  {payment.paymentId}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {payment.description}
                </p>
              </div>

              <Badge
                variant={
                  payment.status ===
                  "Successful"
                    ? "default"
                    : payment.status ===
                        "Failed"
                      ? "destructive"
                      : "secondary"
                }
              >
                {payment.status}
              </Badge>
            </div>

            <p className="mt-5 text-3xl font-bold">
              ₹
              {payment.amount.toLocaleString(
                "en-IN",
              )}
            </p>
          </div>

          <div className="grid gap-3">
            <Info
              icon={CalendarDays}
              label="Payment Date"
              value={payment.date}
            />

            <Info
              icon={CreditCard}
              label="Payment Method"
              value={payment.method}
            />

            <Info
              icon={FileText}
              label="Invoice"
              value={
                payment.invoiceNumber ??
                "Not linked"
              }
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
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
    <div className="rounded-lg border p-4">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-4 w-4" />
        {label}
      </div>

      <p className="mt-1 text-sm font-medium">
        {value}
      </p>
    </div>
  );
}