"use client";

import { RefreshCcw, Send, Zap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { useAccountingStore } from "@/store/accounting-store";
import type { Invoice, InvoiceTab } from "@/types/accounting";

const invoiceTabs = [
  { value: "unpaid", label: "Unpaid" },
  { value: "paid", label: "Paid" },
  { value: "draft", label: "Draft" },
  { value: "all", label: "All" }
] satisfies { value: InvoiceTab; label: string }[];

const today = "2026-04-26";

const statusTone = (invoice: Invoice) => {
  if (invoice.status === "paid") return "green";
  if (invoice.status === "draft") return "neutral";
  if (invoice.dueDate < today) return "red";
  return "amber";
};

export function InvoicingReconciliation() {
  const invoices = useAccountingStore((state) => state.invoices);
  const customers = useAccountingStore((state) => state.customers);
  const invoiceTab = useAccountingStore((state) => state.invoiceTab);
  const setInvoiceTab = useAccountingStore((state) => state.setInvoiceTab);
  const sendOverdueReminders = useAccountingStore(
    (state) => state.sendOverdueReminders
  );
  const reconcilePaymentWebhook = useAccountingStore(
    (state) => state.reconcilePaymentWebhook
  );
  const reconcileBankFeedTransaction = useAccountingStore(
    (state) => state.reconcileBankFeedTransaction
  );
  const currency = useAccountingStore((state) => state.preferences.currency);

  const visibleInvoices = invoices.filter((invoice) =>
    invoiceTab === "all" ? true : invoice.status === invoiceTab
  );
  const overdueCount = invoices.filter(
    (invoice) => invoice.status === "unpaid" && invoice.dueDate < today
  ).length;

  return (
    <section className="content-section invoice-section">
      <div className="section-heading row-heading">
        <div>
          <span className="eyebrow">Invoicing & reconciliation</span>
          <h1>Invoices</h1>
          <p>Tabs, reminders, payment gateway events, and bank feed matching.</p>
        </div>
        <button
          className="button button-danger"
          onClick={sendOverdueReminders}
          type="button"
          disabled={!overdueCount}
        >
          <Send aria-hidden="true" size={16} />
          Send Reminder
        </button>
      </div>

      <div className="table-toolbar">
        <SegmentedControl
          label="Invoice filters"
          options={invoiceTabs}
          value={invoiceTab}
          onChange={setInvoiceTab}
        />
        <Badge tone={overdueCount ? "red" : "green"}>
          {overdueCount} overdue
        </Badge>
      </div>

      <section className="panel table-panel">
        <div className="data-grid-wrap">
          <table className="data-grid invoice-grid">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Due</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Reconciliation</th>
              </tr>
            </thead>
            <tbody>
              {visibleInvoices.map((invoice) => {
                const customer = customers.find(
                  (candidate) => candidate.id === invoice.customerId
                );
                const isPaid = invoice.status === "paid";

                return (
                  <tr key={invoice.id}>
                    <td>
                      <strong>{invoice.number}</strong>
                      <span>Issued {formatDate(invoice.issueDate)}</span>
                    </td>
                    <td>{customer?.fullName ?? "Unknown customer"}</td>
                    <td>{formatDate(invoice.dueDate)}</td>
                    <td>{formatCurrency(invoice.amount, currency)}</td>
                    <td>
                      <Badge tone={statusTone(invoice)}>
                        {invoice.status === "unpaid" && invoice.dueDate < today
                          ? "Overdue"
                          : invoice.status}
                      </Badge>
                    </td>
                    <td>
                      {isPaid ? (
                        <span className="matched-chip">
                          <RefreshCcw aria-hidden="true" size={15} />
                          {invoice.matchedTransactionId ?? "Matched"}
                        </span>
                      ) : (
                        <div className="inline-actions">
                          <button
                            className="button button-ghost compact"
                            onClick={() =>
                              reconcilePaymentWebhook({
                                provider: "stripe",
                                invoiceId: invoice.id,
                                invoiceNumber: invoice.number,
                                amount: invoice.amount,
                                transactionId: `stripe_pi_${invoice.number}`,
                                paidAt: "2026-04-26"
                              })
                            }
                            type="button"
                          >
                            <Zap aria-hidden="true" size={15} />
                            Stripe
                          </button>
                          <button
                            className="button button-ghost compact"
                            onClick={() =>
                              reconcileBankFeedTransaction({
                                provider: "bank-feed",
                                invoiceNumber: invoice.number,
                                amount: invoice.amount,
                                transactionId: `bank_${invoice.number}`,
                                paidAt: "2026-04-26"
                              })
                            }
                            type="button"
                          >
                            Bank
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
