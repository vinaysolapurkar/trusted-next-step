import { NextRequest, NextResponse } from "next/server";
import { listOpportunities, createOpportunity, getUser } from "@/lib/db";

// GET /api/marketplace?status=open&type=job&sector=IT&city=Bengaluru
export async function GET(req: NextRequest) {
  try {
    const params = req.nextUrl.searchParams;
    const opportunities = listOpportunities({
      status: params.get("status") ?? undefined,
      type: params.get("type") ?? undefined,
      sector: params.get("sector") ?? undefined,
      city: params.get("city") ?? undefined,
    });
    return NextResponse.json({ opportunities, total: opportunities.length });
  } catch (err) {
    console.error("Marketplace GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// POST /api/marketplace
// Body: { posted_by?, title, description?, org_name?, city?, sector?, type?, budget?, deadline? }
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const postedBy = body.posted_by ?? req.cookies.get("tns_user_id")?.value;
    if (!postedBy) {
      return NextResponse.json({ error: "Authentication required to post an opportunity" }, { status: 401 });
    }

    const poster = getUser(postedBy);
    if (!poster) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (!body.title) {
      return NextResponse.json({ error: "Opportunity title is required" }, { status: 400 });
    }

    const validTypes = ["job", "gig", "project", "turnaround"];
    if (body.type && !validTypes.includes(body.type)) {
      return NextResponse.json({ error: `type must be one of: ${validTypes.join(", ")}` }, { status: 400 });
    }

    const opportunity = createOpportunity({
      title: body.title,
      description: body.description,
      org_name: body.org_name,
      city: body.city,
      sector: body.sector,
      type: body.type,
      budget: body.budget,
      deadline: body.deadline,
      posted_by: postedBy,
    });

    return NextResponse.json({ opportunity }, { status: 201 });
  } catch (err) {
    console.error("Marketplace POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
