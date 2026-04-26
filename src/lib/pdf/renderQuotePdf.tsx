import { pdf } from "@react-pdf/renderer";
import { QuotePdfDocument } from "./QuotePdfDocument";
import type { Customer, Organization, Preferences, Quote } from "@/types/accounting";

export async function renderQuotePdfBuffer({
  quote,
  customer,
  organization,
  preferences
}: {
  quote: Quote;
  customer: Customer;
  organization: Organization;
  preferences: Preferences;
}) {
  const blob = await pdf(
    <QuotePdfDocument
      quote={quote}
      customer={customer}
      organization={organization}
      preferences={preferences}
    />
  ).toBlob();

  return Buffer.from(await blob.arrayBuffer());
}
