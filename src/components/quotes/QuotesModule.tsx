"use client";

import { Check, FileDown, MailCheck, Send, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { useAccountingStore } from "@/store/accounting-store";
import type { QuoteTemplate } from "@/types/accounting";

const templateOptions = [
  { value: "premium", label: "Premium" },
  { value: "standard", label: "Standard" }
] satisfies { value: QuoteTemplate; label: string }[];

export function QuotesModule() {
  const quotes = useAccountingStore((state) => state.quotes);
  const customers = useAccountingStore((state) => state.customers);
  const preferences = useAccountingStore((state) => state.preferences);
  const selectedQuoteTemplate = useAccountingStore(
    (state) => state.selectedQuoteTemplate
  );
  const setQuoteTemplate = useAccountingStore((state) => state.setQuoteTemplate);
  const updateQuoteStatusFromWebhook = useAccountingStore(
    (state) => state.updateQuoteStatusFromWebhook
  );

  const quote = quotes[0];
  const customer = customers.find(
    (candidate) => candidate.id === quote.customerId
  );
  const quoteTotal = quote.lineItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );

  return (
    <section className="content-section quote-section">
      <div className="section-heading row-heading">
        <div>
          <span className="eyebrow">Quotes module</span>
          <h1>Quote dispatch</h1>
          <p>Custom templates, verified sender email, PDF, and email actions.</p>
        </div>
        <SegmentedControl
          label="Quote template"
          options={templateOptions}
          value={selectedQuoteTemplate}
          onChange={setQuoteTemplate}
        />
      </div>

      <div className="quote-grid">
        <section className="panel quote-preview">
          <div className={`template-shell template-${selectedQuoteTemplate}`}>
            <div className="quote-brand-row">
              <div className="brand-mark small">SC</div>
              <div>
                <strong>Shree Cleaning</strong>
                <span>
                  {selectedQuoteTemplate === "premium"
                    ? "Premium service proposal"
                    : "Standard cleaning quote"}
                </span>
              </div>
              <Badge tone={quote.status === "accepted" ? "green" : "blue"}>
                {quote.status}
              </Badge>
            </div>
            <div className="quote-total">
              <span>{quote.number}</span>
              <strong>{formatCurrency(quoteTotal, preferences.currency)}</strong>
            </div>
            <div className="quote-lines">
              {quote.lineItems.map((item) => (
                <div key={item.id}>
                  <span>{item.description}</span>
                  <strong>
                    {formatCurrency(
                      item.quantity * item.unitPrice,
                      preferences.currency
                    )}
                  </strong>
                </div>
              ))}
            </div>
            <div className="quote-footer">
              <span>Valid until {formatDate(quote.validUntil)}</span>
              <span>{customer?.fullName}</span>
            </div>
          </div>
        </section>

        <section className="panel dispatch-panel">
          <div className="panel-heading">
            <div>
              <Badge tone={preferences.senderVerified ? "green" : "red"}>
                {preferences.senderVerified ? "Verified sender" : "Needs DNS"}
              </Badge>
              <h2>Email Dispatch</h2>
            </div>
          </div>
          <div className="dispatch-stack">
            <div className="setting-row">
              <span>From</span>
              <strong>{preferences.senderEmail}</strong>
            </div>
            <div className="setting-row">
              <span>Provider</span>
              <strong>SendGrid scaffold</strong>
            </div>
            <div className="setting-row">
              <span>PDF</span>
              <strong>react-pdf scaffold</strong>
            </div>
          </div>
          <div className="button-row">
            <button className="button button-primary" type="button">
              <Send aria-hidden="true" size={16} />
              Send Quote
            </button>
            <button className="button button-ghost" type="button">
              <FileDown aria-hidden="true" size={16} />
              Generate PDF
            </button>
          </div>
        </section>

        <section className="panel email-concept">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Client action</span>
              <h2>Email action body</h2>
            </div>
            <MailCheck aria-hidden="true" size={22} />
          </div>
          <div className="email-card">
            <strong>{quote.number} from Shree Cleaning</strong>
            <span>
              {customer?.fullName}, your cleaning proposal is ready for direct
              approval.
            </span>
            <div className="email-actions">
              <button
                className="button button-success"
                onClick={() =>
                  updateQuoteStatusFromWebhook(quote.id, "accepted")
                }
                type="button"
              >
                <Check aria-hidden="true" size={16} />
                Accept
              </button>
              <button
                className="button button-danger"
                onClick={() =>
                  updateQuoteStatusFromWebhook(quote.id, "rejected")
                }
                type="button"
              >
                <X aria-hidden="true" size={16} />
                Reject
              </button>
            </div>
          </div>
          <p className="microcopy">
            Signed action links target the quote webhook, so the app can update
            status without a portal sign-in.
          </p>
        </section>
      </div>
    </section>
  );
}
