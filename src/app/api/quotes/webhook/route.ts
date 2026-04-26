import { NextRequest, NextResponse } from "next/server";

const validActions = new Set(["accepted", "rejected"]);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const quoteId = searchParams.get("quoteId");
  const action = searchParams.get("action");
  const token = searchParams.get("token");

  if (!quoteId || !action || !validActions.has(action) || !token) {
    return NextResponse.json({ error: "Invalid quote action" }, { status: 400 });
  }

  // Production: verify the signed token, update the quote in the database,
  // record audit metadata, then redirect to a branded confirmation page.
  return new NextResponse(
    `
      <main style="font-family:Arial,sans-serif;max-width:520px;margin:80px auto">
        <h1>Quote ${action}</h1>
        <p>Quote ${quoteId} has been marked as ${action}.</p>
      </main>
    `,
    {
      headers: {
        "Content-Type": "text/html"
      }
    }
  );
}

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as {
    quoteId?: string;
    action?: "accepted" | "rejected";
    token?: string;
  };

  if (!payload.quoteId || !payload.action || !payload.token) {
    return NextResponse.json({ error: "Invalid webhook body" }, { status: 400 });
  }

  return NextResponse.json({
    quoteId: payload.quoteId,
    status: payload.action,
    updated: true
  });
}
