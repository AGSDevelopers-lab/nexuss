"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  BillingHeader,
  CancelSubscriptionDialog,
  CurrentPlanCard,
  InvoiceDetailsSheet,
  InvoiceTable,
  PaymentDetailsSheet,
  PaymentHistoryTable,
  PlanComparison,
  RenewalCard,
  SeatManagementCard,
  TrialManagementCard,
  UpgradePlanDialog,
} from "./components";

import {
  invoices as initialInvoices,
  payments as initialPayments,
  subscriptionPlans,
  subscriptionState,
} from "./constants/subscription";

import type {
  BillingInterval,
  Invoice,
  Payment,
  SubscriptionPlan,
  SubscriptionState,
} from "./types/subscription";

const STORAGE_KEY =
  "amrut-subscription-billing";

export default function SubscriptionPage() {
  const [
    state,
    setState,
  ] = useState<SubscriptionState>(
    subscriptionState,
  );

  const [
    upgradeOpen,
    setUpgradeOpen,
  ] = useState(false);

  const [
    selectedPlan,
    setSelectedPlan,
  ] = useState<SubscriptionPlan | null>(
    null,
  );

  const [
    cancelOpen,
    setCancelOpen,
  ] = useState(false);

  const [
    selectedInvoice,
    setSelectedInvoice,
  ] = useState<Invoice | null>(
    null,
  );

  const [
    invoiceDetailsOpen,
    setInvoiceDetailsOpen,
  ] = useState(false);

  const [
    selectedPayment,
    setSelectedPayment,
  ] = useState<Payment | null>(
    null,
  );

  const [
    paymentDetailsOpen,
    setPaymentDetailsOpen,
  ] = useState(false);

  useEffect(() => {
    try {
      const stored =
        window.localStorage.getItem(
          STORAGE_KEY,
        );

      if (!stored) {
        return;
      }

      const parsed =
        JSON.parse(
          stored,
        ) as SubscriptionState;

      if (
        parsed?.subscription &&
        Array.isArray(
          parsed.invoices,
        ) &&
        Array.isArray(
          parsed.payments,
        )
      ) {
        setState(parsed);
      }
    } catch {
      window.localStorage.removeItem(
        STORAGE_KEY,
      );
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state),
    );
  }, [state]);

  const currentPlan =
    subscriptionPlans.find(
      (plan) =>
        plan.id ===
        state.subscription.planId,
    ) ??
    subscriptionPlans[0];

  const openUpgrade = (
    plan: SubscriptionPlan,
  ) => {
    setSelectedPlan(plan);
    setUpgradeOpen(true);
  };

  const handlePlanChange = (
    plan: SubscriptionPlan,
    billingInterval: BillingInterval,
  ) => {
    const price =
      billingInterval ===
      "Monthly"
        ? plan.monthlyPrice
        : plan.yearlyPrice;

    setState((current) => ({
      ...current,

      subscription: {
        ...current.subscription,

        planId: plan.id,
        billingInterval,
        status: "Active",

        seatsPurchased:
          Math.max(
            current.subscription
              .seatsPurchased,
            plan.includedSeats,
          ),

        amountDue:
          price,

        nextBillingDate:
          billingInterval ===
          "Monthly"
            ? "01 Sep 2026"
            : "01 Aug 2027",

        autoRenew: true,
      },
    }));

    setUpgradeOpen(false);
    setSelectedPlan(null);
  };

  const handleSeatChange = (
    seats: number,
  ) => {
    setState((current) => ({
      ...current,

      subscription: {
        ...current.subscription,
        seatsPurchased: Math.max(
          current.subscription
            .seatsUsed,
          seats,
          currentPlan.includedSeats,
        ),
      },
    }));
  };

  const handleAutoRenew = (
    enabled: boolean,
  ) => {
    setState((current) => ({
      ...current,

      subscription: {
        ...current.subscription,
        autoRenew: enabled,
      },
    }));
  };

  const handleCancel = () => {
    setState((current) => ({
      ...current,

      subscription: {
        ...current.subscription,
        status: "Cancelled",
        autoRenew: false,
      },
    }));

    setCancelOpen(false);
  };

  const handleInvoiceView = (
    invoice: Invoice,
  ) => {
    setSelectedInvoice(invoice);
    setInvoiceDetailsOpen(true);
  };

  const handleInvoiceDownload = (
    invoice: Invoice,
  ) => {
    const content = [
      `Invoice: ${invoice.invoiceNumber}`,
      `Plan: ${invoice.planName}`,
      `Billing Period: ${invoice.billingPeriod}`,
      `Issue Date: ${invoice.issueDate}`,
      `Due Date: ${invoice.dueDate}`,
      `Amount: ₹${invoice.amount.toLocaleString("en-IN")}`,
      `Status: ${invoice.status}`,
    ].join("\n");

    const blob = new Blob(
      [content],
      {
        type: "text/plain;charset=utf-8",
      },
    );

    const url =
      URL.createObjectURL(
        blob,
      );

    const link =
      window.document.createElement(
        "a",
      );

    link.href = url;
    link.download = `${invoice.invoiceNumber}.txt`;

    window.document.body.appendChild(
      link,
    );

    link.click();

    window.document.body.removeChild(
      link,
    );

    URL.revokeObjectURL(
      url,
    );
  };

  const handlePaymentView = (
    payment: Payment,
  ) => {
    setSelectedPayment(payment);
    setPaymentDetailsOpen(true);
  };

  const paidInvoices =
    useMemo(
      () =>
        state.invoices.filter(
          (invoice) =>
            invoice.status === "Paid",
        ),
      [state.invoices],
    );

  return (
    <main className="space-y-7">
      <BillingHeader />

      <CurrentPlanCard
        plan={currentPlan}
        subscription={
          state.subscription
        }
        onUpgrade={() =>
          openUpgrade(
            currentPlan,
          )
        }
      />

      <PlanComparison
        plans={subscriptionPlans}
        subscription={
          state.subscription
        }
        onSelect={openUpgrade}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <SeatManagementCard
          subscription={
            state.subscription
          }
          plan={currentPlan}
          onChange={
            handleSeatChange
          }
        />

        <TrialManagementCard
          subscription={
            state.subscription
          }
        />
      </div>

      <RenewalCard
        subscription={
          state.subscription
        }
        onToggleAutoRenew={
          handleAutoRenew
        }
        onCancel={() =>
          setCancelOpen(true)
        }
      />

      <InvoiceTable
        invoices={state.invoices}
        onView={
          handleInvoiceView
        }
        onDownload={
          handleInvoiceDownload
        }
      />

      <PaymentHistoryTable
        payments={state.payments}
        onView={
          handlePaymentView
        }
      />

      <UpgradePlanDialog
        open={upgradeOpen}
        onOpenChange={
          setUpgradeOpen
        }
        plans={subscriptionPlans}
        subscription={
          state.subscription
        }
        selectedPlan={selectedPlan}
        onConfirm={
          handlePlanChange
        }
      />

      <CancelSubscriptionDialog
        open={cancelOpen}
        onOpenChange={
          setCancelOpen
        }
        onConfirm={
          handleCancel
        }
      />

      <InvoiceDetailsSheet
        invoice={selectedInvoice}
        open={
          invoiceDetailsOpen
        }
        onOpenChange={
          setInvoiceDetailsOpen
        }
      />

      <PaymentDetailsSheet
        payment={selectedPayment}
        open={
          paymentDetailsOpen
        }
        onOpenChange={
          setPaymentDetailsOpen
        }
      />
    </main>
  );
}