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
  Invoice,
} from "../types/subscription";

interface InvoiceDetailsSheetProps {
  invoice: Invoice | null;
  open: boolean;
  onOpenChange: (
    open: boolean,
  ) => void;
}

export function InvoiceDetailsSheet({
  invoice,
  open,
  onOpenChange,
}: InvoiceDetailsSheetProps) {
  if (!invoice) {
    return null;
  }

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent className="overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>
            Invoice Details
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-5 px-4 pb-8">
          <div className="rounded-xl border p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">
                  {invoice.invoiceNumber}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {invoice.planName}
                </p>
              </div>

              <Badge
                variant={
                  invoice.status ===
                  "Paid"
                    ? "default"
                    : "secondary"
                }
              >
                {invoice.status}
              </Badge>
            </div>

            <p className="mt-5 text-3xl font-bold">
              ₹
              {invoice.amount.toLocaleString(
                "en-IN",
              )}
            </p>
          </div>

          <div className="grid gap-3">
            <Info
              icon={CalendarDays}
              label="Issue Date"
              value={
                invoice.issueDate
              }
            />

            <Info
              icon={CalendarDays}
              label="Due Date"
              value={invoice.dueDate}
            />

            <Info
              icon={CreditCard}
              label="Billing Period"
              value={
                invoice.billingPeriod
              }
            />

            <Info
              icon={FileText}
              label="Plan"
              value={invoice.planName}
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