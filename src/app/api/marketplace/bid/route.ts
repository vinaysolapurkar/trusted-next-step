import { NextRequest, NextResponse } from "next/server";
import { createBid, getUser, getDb } from "@/lib/db";

// POST /api/marketplace/bid
// Body: { opportunity_id, user_id?, proposal?, amount? }
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const userId = body.user_id ?? req.cookies.get("tns_user_id")?.value;
    if (!userId) {
      return NextResponse.json({ error: "Authentication required to submit a bid" }, { status: 401 });
    }

    const user = getUser(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (!body.opportunity_id) {
      return NextResponse.json({ error: "opportunity_id is required" }, { status: 400 });
    }

    // Check the opportunity exists and is open
    const db = getDb();
    const opp = db.prepare("SELECT * FROM opportunities WHERE id = ?").get(body.opportunity_id) as { id: string; status: string } | undefined;
    if (!opp) {
      return NextResponse.json({ error: "Opportunity not found" }, { status: 404 });
    }
    if (opp.status !== "open") {
      return NextResponse.json({ error: "This opportunity is not accepting bids" }, { status: 409 });
    }

    // Prevent duplicate bids
    const existing = db.prepare("SELECT id FROM bids WHERE opportunity_id = ? AND user_id = ?").get(body.opportunity_id, userId);
    if (existing) {
      return NextResponse.json({ error: "You have already submitted a bid for this opportunity" }, { status: 409 });
    }

    const bid = createBid({
      opportunity_id: body.opportunity_id,
      user_id: userId,
      proposal: body.proposal,
      amount: body.amount,
    });

    return NextResponse.json({ bid }, { status: 201 });
  } catch (err) {
    console.error("Bid POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// GET /api/marketplace/bid?opportunity_id=xxx
export async function GET(req: NextRequest) {
  try {
    const opportunityId = req.nextUrl.searchParams.get("opportunity_id");
    const userId = req.nextUrl.searchParams.get("user_id") ?? req.cookies.get("tns_user_id")?.value;

    if (!opportunityId && !userId) {
      return NextResponse.json({ error: "opportunity_id or user_id required" }, { status: 400 });
    }

    const db = getDb();
    let bids: unknown[];

    if (opportunityId) {
      bids = db.prepare("SELECT * FROM bids WHERE opportunity_id = ? ORDER BY created_at DESC").all(opportunityId);
    } else {
      bids = db.prepare("SELECT * FROM bids WHERE user_id = ? ORDER BY created_at DESC").all(userId!);
    }

    return NextResponse.json({ bids, total: bids.length });
  } catch (err) {
    console.error("Bid GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
