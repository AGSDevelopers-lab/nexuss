import type {
  Invoice,
  Payment,
  SubscriptionPlan,
  SubscriptionState,
} from "../types/subscription";

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description:
      "Essential workforce management for small organizations.",
    monthlyPrice: 999,
    yearlyPrice: 9990,
    includedSeats: 25,
    additionalSeatPrice: 39,
    features: [
      "Employee management",
      "Attendance management",
      "Leave management",
      "Basic reports",
      "Document management",
    ],
  },

  {
    id: "professional",
    name: "Professional",
    description:
      "Advanced workforce tools for growing organizations.",
    monthlyPrice: 2499,
    yearlyPrice: 24990,
    includedSeats: 100,
    additionalSeatPrice: 29,
    highlighted: true,
    features: [
      "Everything in Starter",
      "Project management",
      "Task management",
      "Advanced reports",
      "Role & permission management",
      "Audit logs",
      "Calendar",
      "Integrations",
    ],
  },

  {
    id: "enterprise",
    name: "Enterprise",
    description:
      "Complete workforce platform for larger organizations.",
    monthlyPrice: 5999,
    yearlyPrice: 59990,
    includedSeats: 500,
    additionalSeatPrice: 19,
    features: [
      "Everything in Professional",
      "Advanced analytics",
      "Custom roles",
      "Priority support",
      "AI-powered features",
      "Advanced security controls",
      "Custom integrations",
      "Dedicated account support",
    ],
  },
];

export const invoices: Invoice[] = [
  {
    id: "inv-001",
    invoiceNumber: "INV-2026-001",
    issueDate: "01 Aug 2026",
    dueDate: "01 Aug 2026",
    amount: 2499,
    currency: "INR",
    status: "Paid",
    planName: "Professional",
    billingPeriod: "Aug 2026",
  },
  {
    id: "inv-002",
    invoiceNumber: "INV-2026-002",
    issueDate: "01 Jul 2026",
    dueDate: "01 Jul 2026",
    amount: 2499,
    currency: "INR",
    status: "Paid",
    planName: "Professional",
    billingPeriod: "Jul 2026",
  },
  {
    id: "inv-003",
    invoiceNumber: "INV-2026-003",
    issueDate: "01 Jun 2026",
    dueDate: "01 Jun 2026",
    amount: 2499,
    currency: "INR",
    status: "Paid",
    planName: "Professional",
    billingPeriod: "Jun 2026",
  },
  {
    id: "inv-004",
    invoiceNumber: "INV-2026-004",
    issueDate: "01 May 2026",
    dueDate: "01 May 2026",
    amount: 2499,
    currency: "INR",
    status: "Paid",
    planName: "Professional",
    billingPeriod: "May 2026",
  },
];

export const payments: Payment[] = [
  {
    id: "pay-001",
    paymentId: "PAY-8F21K3",
    date: "01 Aug 2026",
    amount: 2499,
    currency: "INR",
    status: "Successful",
    method: "Card",
    description: "Professional plan renewal",
    invoiceNumber: "INV-2026-001",
  },
  {
    id: "pay-002",
    paymentId: "PAY-5D91P2",
    date: "01 Jul 2026",
    amount: 2499,
    currency: "INR",
    status: "Successful",
    method: "Card",
    description: "Professional plan renewal",
    invoiceNumber: "INV-2026-002",
  },
  {
    id: "pay-003",
    paymentId: "PAY-1A77M4",
    date: "01 Jun 2026",
    amount: 2499,
    currency: "INR",
    status: "Successful",
    method: "Card",
    description: "Professional plan renewal",
    invoiceNumber: "INV-2026-003",
  },
];

export const subscriptionState: SubscriptionState = {
  subscription: {
    planId: "professional",
    billingInterval: "Monthly",
    status: "Active",

    seatsPurchased: 100,
    seatsUsed: 64,

    trialStartedAt: null,
    trialEndsAt: null,

    currentPeriodStart: "01 Aug 2026",
    currentPeriodEnd: "31 Aug 2026",

    nextBillingDate: "01 Sep 2026",
    amountDue: 2499,

    autoRenew: true,

    paymentMethod: {
      type: "Card",
      lastFour: "4242",
      name: "Company Billing",
      expiry: "08/28",
    },
  },

  invoices,
  payments,
};