import { NextRequest, NextResponse } from "next/server";
import { listCohorts, createCohort, getUser } from "@/lib/db";

// GET /api/cohorts?status=active&language=en&city=Bengaluru
export async function GET(req: NextRequest) {
  try {
    const params = req.nextUrl.searchParams;
    const cohorts = listCohorts({
      status: params.get("status") ?? undefined,
      language: params.get("language") ?? undefined,
      city: params.get("city") ?? undefined,
    });
    return NextResponse.json({ cohorts, total: cohorts.length });
  } catch (err) {
    console.error("Cohorts GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// POST /api/cohorts (admin only)
// Body: { admin_user_id, name, description?, category?, language?, city?, level?, mentor_id?, max_members?, start_date? }
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Basic admin check — in production this would be a JWT role check
    const adminId = body.admin_user_id ?? req.cookies.get("tns_user_id")?.value;
    if (!adminId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = getUser(adminId);
    if (!admin) {
      return NextResponse.json({ error: "Admin user not found" }, { status: 403 });
    }

    if (!body.name) {
      return NextResponse.json({ error: "Cohort name is required" }, { status: 400 });
    }

    const cohort = createCohort({
      name: body.name,
      description: body.description,
      category: body.category,
      language: body.language,
      city: body.city,
      level: body.level,
      mentor_id: body.mentor_id,
      max_members: body.max_members,
      start_date: body.start_date,
    });

    return NextResponse.json({ cohort }, { status: 201 });
  } catch (err) {
    console.error("Cohorts POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
