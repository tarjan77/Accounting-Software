import { NextRequest, NextResponse } from "next/server";
import {
  normalizeBankFeedTransaction,
  normalizeStripeEvent
} from "@/lib/webhooks/reconciliation";

export async function POST(request: NextRequest) {
  const provider = request.nextUrl.searchParams.get("provider") ?? "stripe";
  const body = await request.json();

  // Production: verify Stripe signatures or bank-feed webhook signatures
  // before persisting reconciliation changes.
  const normalized =
    provider === "bank-feed"
      ? normalizeBankFeedTransaction(body)
      : normalizeStripeEvent(body);

  return NextResponse.json({
    event: normalized,
    nextAction:
      "Persist event, match invoice by ID/reference/amount, then mark invoice paid."
  });
}
