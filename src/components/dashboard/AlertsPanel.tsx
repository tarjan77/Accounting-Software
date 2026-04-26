"use client";

import { AlertTriangle, Send } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { useAccountingStore } from "@/store/accounting-store";

const today = "2026-04-26";

export function AlertsPanel() {
  const invoices = useAccountingStore((state) => state.invoices);
  const customers = useAccountingStore((state) => state.customers);
  const sendOverdueReminders = useAccountingStore(
    (state) => state.sendOverdueReminders
  );
  const currency = useAccountingStore((state) => state.preferences.currency);

  const overdueInvoices = invoices.filter(
    (invoice) => invoice.status === "unpaid" && invoice.dueDate < today
  );
  const pendingInvoices = invoices.filter(
    (invoice) => invoice.status === "unpaid" && invoice.dueDate >= today
  );

  return (
    <section className="panel alert-panel">
      <div className="panel-heading">
        <div>
          <Badge tone={overdueInvoices.length ? "red" : "green"}>
            {overdueInvoices.length ? "Action needed" : "Clear"}
          </Badge>
          <h2>Invoice Alerts</h2>
        </div>
        <button
          className="button button-danger"
          onClick={sendOverdueReminders}
          type="button"
          disabled={!overdueInvoices.length}
        >
          <Send aria-hidden="true" size={16} />
          Send Reminder
        </button>
      </div>

      <div className="alert-summary">
        <div>
          <span>Overdue</span>
          <strong>{overdueInvoices.length}</strong>
        </div>
        <div>
          <span>Pending</span>
          <strong>{pendingInvoices.length}</strong>
        </div>
      </div>

      <div className="alert-list">
        {overdueInvoices.map((invoice) => {
          const customer = customers.find(
            (candidate) => candidate.id === invoice.customerId
          );
          return (
            <article className="alert-row" key={invoice.id}>
              <AlertTriangle aria-hidden="true" size={18} />
              <div>
                <strong>{invoice.number}</strong>
                <span>
                  {customer?.fullName ?? "Unknown customer"} due{" "}
                  {formatDate(invoice.dueDate)}
                </span>
              </div>
              <b>{formatCurrency(invoice.amount, currency)}</b>
            </article>
          );
        })}
      </div>
    </section>
  );
}
