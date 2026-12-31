import {
  CreditCard,
} from "lucide-react";

export function BillingHeader() {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <CreditCard className="h-6 w-6 text-primary" />

        <h1 className="text-3xl font-bold tracking-tight">
          Subscription & Billing
        </h1>
      </div>

      <p className="max-w-3xl text-muted-foreground">
        Manage your organization&apos;s subscription, seats,
        billing history, invoices, payments and renewal settings.
      </p>
    </div>
  );
}