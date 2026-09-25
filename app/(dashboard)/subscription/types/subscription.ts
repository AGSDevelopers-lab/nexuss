export type BillingInterval =
  | "Monthly"
  | "Yearly";

export type SubscriptionStatus =
  | "Trial"
  | "Active"
  | "Past Due"
  | "Cancelled";

export type InvoiceStatus =
  | "Paid"
  | "Pending"
  | "Overdue"
  | "Void";

export type PaymentStatus =
  | "Successful"
  | "Pending"
  | "Failed"
  | "Refunded";

export type PaymentMethodType =
  | "Card"
  | "UPI"
  | "Bank Transfer";

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  includedSeats: number;
  additionalSeatPrice: number;
  features: string[];
  highlighted?: boolean;
}

export interface Subscription {
  planId: string;
  billingInterval: BillingInterval;
  status: SubscriptionStatus;

  seatsPurchased: number;
  seatsUsed: number;

  trialStartedAt: string | null;
  trialEndsAt: string | null;

  currentPeriodStart: string;
  currentPeriodEnd: string;

  nextBillingDate: string;
  amountDue: number;

  autoRenew: boolean;

  paymentMethod: {
    type: PaymentMethodType;
    lastFour?: string;
    name?: string;
    expiry?: string;
  } | null;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  planName: string;
  billingPeriod: string;
}

export interface Payment {
  id: string;
  paymentId: string;
  date: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethodType;
  description: string;
  invoiceNumber?: string;
}

export interface SubscriptionState {
  subscription: Subscription;
  invoices: Invoice[];
  payments: Payment[];
}