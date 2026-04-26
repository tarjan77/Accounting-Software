import sgMail from "@sendgrid/mail";
import type { Customer, Organization, Preferences, Quote } from "@/types/accounting";

export interface QuoteDispatchInput {
  quote: Quote;
  customer: Customer;
  organization: Organization;
  preferences: Preferences;
  pdfBuffer: Buffer;
  appBaseUrl: string;
  signedActionToken: string;
}

const quoteTotal = (quote: Quote) =>
  quote.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

export function buildQuoteEmailHtml({
  quote,
  organization,
  appBaseUrl,
  signedActionToken
}: Omit<QuoteDispatchInput, "customer" | "preferences" | "pdfBuffer">) {
  const acceptUrl = `${appBaseUrl}/api/quotes/webhook?action=accepted&quoteId=${quote.id}&token=${signedActionToken}`;
  const rejectUrl = `${appBaseUrl}/api/quotes/webhook?action=rejected&quoteId=${quote.id}&token=${signedActionToken}`;

  return `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#17211b">
      <h1 style="font-size:22px">${organization.name} quote ${quote.number}</h1>
      <p>Your proposal is attached as a PDF.</p>
      <p style="font-size:26px;font-weight:700">AUD ${quoteTotal(quote)}</p>
      <table role="presentation" cellpadding="0" cellspacing="0">
        <tr>
          <td>
            <a href="${acceptUrl}" style="display:inline-block;background:#1d8f67;color:#fff;padding:12px 18px;text-decoration:none;border-radius:6px">Accept</a>
          </td>
          <td style="width:10px"></td>
          <td>
            <a href="${rejectUrl}" style="display:inline-block;background:#cf3f3f;color:#fff;padding:12px 18px;text-decoration:none;border-radius:6px">Reject</a>
          </td>
        </tr>
      </table>
    </div>
  `;
}

export async function sendQuoteEmail(input: QuoteDispatchInput) {
  if (!input.preferences.senderVerified) {
    throw new Error("Sender email must be verified before quote dispatch.");
  }

  if (!process.env.SENDGRID_API_KEY) {
    return {
      mode: "mock",
      providerMessageId: `mock-sendgrid-${input.quote.id}`,
      from: input.preferences.senderEmail,
      to: input.customer.email
    };
  }

  sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  const [lineItem] = input.quote.lineItems;
  const html = buildQuoteEmailHtml(input);

  const response = await sgMail.send({
    to: input.customer.email,
    from: input.preferences.senderEmail,
    subject: `${input.organization.name} quote ${input.quote.number}`,
    html,
    attachments: [
      {
        content: input.pdfBuffer.toString("base64"),
        filename: `${input.quote.number}.pdf`,
        type: "application/pdf",
        disposition: "attachment"
      }
    ],
    customArgs: {
      quoteId: input.quote.id,
      quoteNumber: input.quote.number,
      firstLineItem: lineItem?.description ?? "Quote"
    }
  });

  return {
    mode: "sendgrid",
    providerMessageId: response[0].headers["x-message-id"],
    from: input.preferences.senderEmail,
    to: input.customer.email
  };
}
