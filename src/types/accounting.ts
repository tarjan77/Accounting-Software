export type Timeframe = "last-month" | "3-months" | "1-year";
export type CustomerType = "business" | "individual";
export type InvoiceStatus = "draft" | "unpaid" | "paid";
export type InvoiceTab = "unpaid" | "paid" | "draft" | "all";
export type QuoteStatus = "draft" | "sent" | "accepted" | "rejected";
export type QuoteTemplate = "standard" | "premium";
export type ActivityKind =
  | "invoice"
  | "quote"
  | "payment"
  | "customer"
  | "system";

export interface Organization {
  id: string;
  name: string;
  ownerName: string;
  portalUrl: string;
  logoUrl?: string;
}

export interface Preferences {
  senderEmail: string;
  senderVerified: boolean;
  currency: "AUD" | "USD" | "NZD" | "GBP";
  taxName: string;
  taxRate: number;
  discountsEnabled: boolean;
  shippingChargesEnabled: boolean;
  taxInclusivePricing: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Accountant" | "Staff";
}

export interface Customer {
  id: string;
  fullName: string;
  address: string;
  contact: string;
  email: string;
  taxable: boolean;
  type: CustomerType;
  companyName?: string;
  tradingName?: string;
  abn?: string;
  industry?: string;
  notes?: string;
}

export interface Invoice {
  id: string;
  number: string;
  customerId: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  tax: number;
  status: InvoiceStatus;
  lastReminderAt?: string;
  paidAt?: string;
  matchedTransactionId?: string;
}

export interface QuoteLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Quote {
  id: string;
  number: string;
  customerId: string;
  status: QuoteStatus;
  template: QuoteTemplate;
  validUntil: string;
  lineItems: QuoteLineItem[];
}

export interface FinancialPoint {
  label: string;
  income: number;
  expenditure: number;
}

export interface Activity {
  id: string;
  kind: ActivityKind;
  title: string;
  description: string;
  timestamp: string;
  amount?: number;
}

export interface PaymentWebhookPayload {
  provider: "stripe" | "bank-feed";
  invoiceId?: string;
  invoiceNumber?: string;
  amount: number;
  transactionId: string;
  paidAt: string;
}
