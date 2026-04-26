import { NextRequest, NextResponse } from "next/server";
import {
  customers,
  organizations,
  preferences,
  quotes
} from "@/data/mock-accounting";
import { sendQuoteEmail } from "@/lib/email/sendQuote";
import { renderQuotePdfBuffer } from "@/lib/pdf/renderQuotePdf";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    quoteId?: string;
    appBaseUrl?: string;
  };

  const quote = quotes.find((candidate) => candidate.id === body.quoteId);

  if (!quote) {
    return NextResponse.json({ error: "Quote not found" }, { status: 404 });
  }

  const customer = customers.find(
    (candidate) => candidate.id === quote.customerId
  );

  if (!customer) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }

  const organization = organizations[0];
  const pdfBuffer = await renderQuotePdfBuffer({
    quote,
    customer,
    organization,
    preferences
  });

  const result = await sendQuoteEmail({
    quote,
    customer,
    organization,
    preferences,
    pdfBuffer,
    appBaseUrl:
      body.appBaseUrl ??
      process.env.NEXT_PUBLIC_APP_URL ??
      "http://localhost:3000",
    signedActionToken: "replace-with-hmac-token"
  });

  return NextResponse.json({
    quoteId: quote.id,
    status: "queued",
    dispatch: result
  });
}
