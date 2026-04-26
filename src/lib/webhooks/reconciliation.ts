import type { PaymentWebhookPayload } from "@/types/accounting";

export function normalizeStripeEvent(event: {
  id: string;
  created?: number;
  data?: {
    object?: {
      id?: string;
      amount_received?: number;
      amount?: number;
      metadata?: Record<string, string | undefined>;
    };
  };
}): PaymentWebhookPayload {
  const paymentIntent = event.data?.object;
  const amountInCents = paymentIntent?.amount_received ?? paymentIntent?.amount ?? 0;

  return {
    provider: "stripe",
    invoiceId: paymentIntent?.metadata?.invoiceId,
    invoiceNumber: paymentIntent?.metadata?.invoiceNumber,
    amount: amountInCents / 100,
    transactionId: paymentIntent?.id ?? event.id,
    paidAt: event.created
      ? new Date(event.created * 1000).toISOString()
      : new Date().toISOString()
  };
}

export function normalizeBankFeedTransaction(transaction: {
  id: string;
  reference?: string;
  amount: number;
  postedAt: string;
}): PaymentWebhookPayload {
  const invoiceNumber = transaction.reference?.match(/INV-\d+/)?.[0];

  return {
    provider: "bank-feed",
    invoiceNumber,
    amount: transaction.amount,
    transactionId: transaction.id,
    paidAt: transaction.postedAt
  };
}
