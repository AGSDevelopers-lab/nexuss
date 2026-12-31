import {
  CreditCard,
  FileText,
  IndianRupee,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type {
  Invoice,
  Payment,
} from "../types/subscription";

interface BillingHistoryCardProps {
  invoices: Invoice[];
  payments: Payment[];
}

export function BillingHistoryCard({
  invoices,
  payments,
}: BillingHistoryCardProps) {
  const totalInvoiced = invoices.reduce(
    (total, invoice) =>
      total + invoice.amount,
    0,
  );

  const totalPaid = payments
    .filter(
      (payment) =>
        payment.status ===
        "Successful",
    )
    .reduce(
      (total, payment) =>
        total + payment.amount,
      0,
    );

  const pendingInvoices =
    invoices.filter(
      (invoice) =>
        invoice.status === "Pending" ||
        invoice.status === "Overdue",
    ).length;

  const recentInvoices =
    invoices.slice(0, 3);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>
              Billing History
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Overview of your organization&apos;s recent billing activity.
            </p>
          </div>

          <Badge variant="secondary">
            {invoices.length} invoices
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <SummaryCard
            icon={IndianRupee}
            label="Total Invoiced"
            value={`₹${totalInvoiced.toLocaleString(
              "en-IN",
            )}`}
          />

          <SummaryCard
            icon={CreditCard}
            label="Total Paid"
            value={`₹${totalPaid.toLocaleString(
              "en-IN",
            )}`}
          />

          <SummaryCard
            icon={FileText}
            label="Pending Invoices"
            value={String(
              pendingInvoices,
            )}
          />
        </div>

        <div className="space-y-3">
          <div>
            <p className="font-semibold">
              Recent Billing
            </p>

            <p className="text-sm text-muted-foreground">
              Latest invoices generated for the subscription.
            </p>
          </div>

          {recentInvoices.length ===
          0 ? (
            <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
              No billing records available.
            </div>
          ) : (
            <div className="space-y-2">
              {recentInvoices.map(
                (invoice) => (
                  <div
                    key={invoice.id}
                    className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileText className="h-4 w-4" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-medium">
                          {
                            invoice.invoiceNumber
                          }
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {
                            invoice.billingPeriod
                          }{" "}
                          ·{" "}
                          {
                            invoice.issueDate
                          }
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:justify-end">
                      <p className="font-semibold">
                        ₹
                        {invoice.amount.toLocaleString(
                          "en-IN",
                        )}
                      </p>

                      <Badge
                        variant={
                          invoice.status ===
                          "Paid"
                            ? "default"
                            : invoice.status ===
                                "Overdue"
                              ? "destructive"
                              : "secondary"
                        }
                      >
                        {invoice.status}
                      </Badge>
                    </div>
                  </div>
                ),
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border p-4">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-4 w-4" />
        {label}
      </div>

      <p className="mt-2 text-xl font-bold">
        {value}
      </p>
    </div>
  );
}