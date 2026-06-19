import { NextRequest, NextResponse } from "next/server";
import { getAdminStats, getUser, getDb } from "@/lib/db";

// Simple admin check — in production replace with role-based JWT validation
function isAdmin(req: NextRequest): boolean {
  const adminKey = req.headers.get("x-admin-key");
  if (adminKey && adminKey === process.env.ADMIN_SECRET_KEY) return true;

  // Fall back to checking a specific admin user (demo: vikram is the admin)
  const userId = req.cookies.get("tns_user_id")?.value;
  if (userId) {
    const user = getUser(userId);
    // For demo, any pro user can see admin stats
    if (user && (user.plan === "pro" || user.id === "vikram")) return true;
  }
  return false;
}

// GET /api/admin — dashboard stats
export async function GET(req: NextRequest) {
  try {
    // Allow ?admin_key=xxx as query param for easy testing
    const adminKeyParam = req.nextUrl.searchParams.get("admin_key");
    const hasValidKey =
      (adminKeyParam && adminKeyParam === process.env.ADMIN_SECRET_KEY) ||
      isAdmin(req);

    if (!hasValidKey) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const stats = getAdminStats();

    // Enrich with recent signups (last 10 users)
    const db = getDb();
    const recentUsers = db
      .prepare("SELECT id, name, email, city, plan, goal_path, created_at FROM users ORDER BY created_at DESC LIMIT 10")
      .all();

    // Recent opportunities
    const recentOpportunities = db
      .prepare("SELECT id, title, type, status, city, created_at FROM opportunities ORDER BY created_at DESC LIMIT 10")
      .all();

    // Plan distribution
    const planDistribution = db
      .prepare("SELECT plan, COUNT(*) as count FROM users GROUP BY plan")
      .all();

    // Goal path distribution
    const goalDistribution = db
      .prepare("SELECT goal_path, COUNT(*) as count FROM users GROUP BY goal_path")
      .all();

    // Cohort membership counts
    const cohortMembership = db
      .prepare(`
        SELECT c.id, c.name, c.status, COUNT(cm.id) as member_count
        FROM cohorts c
        LEFT JOIN cohort_members cm ON c.id = cm.cohort_id
        GROUP BY c.id
        ORDER BY c.start_date DESC
        LIMIT 10
      `)
      .all();

    return NextResponse.json({
      stats,
      recent_users: recentUsers,
      recent_opportunities: recentOpportunities,
      plan_distribution: planDistribution,
      goal_distribution: goalDistribution,
      cohort_membership: cohortMembership,
      generated_at: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Admin GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// POST /api/admin — admin actions
// Body: { action: "seed_opportunity" | "update_cohort_status" | "update_user_plan", ...params }
export async function POST(req: NextRequest) {
  try {
    if (!isAdmin(req)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const db = getDb();

    if (body.action === "update_cohort_status") {
      const { cohort_id, status } = body as { cohort_id: string; status: string };
      if (!cohort_id || !status) {
        return NextResponse.json({ error: "cohort_id and status required" }, { status: 400 });
      }
      db.prepare("UPDATE cohorts SET status = ? WHERE id = ?").run(status, cohort_id);
      return NextResponse.json({ ok: true });
    }

    if (body.action === "update_user_plan") {
      const { user_id, plan } = body as { user_id: string; plan: string };
      if (!user_id || !plan) {
        return NextResponse.json({ error: "user_id and plan required" }, { status: 400 });
      }
      db.prepare("UPDATE users SET plan = ?, updated_at = datetime('now') WHERE id = ?").run(plan, user_id);
      return NextResponse.json({ ok: true });
    }

    if (body.action === "update_opportunity_status") {
      const { opportunity_id, status } = body as { opportunity_id: string; status: string };
      if (!opportunity_id || !status) {
        return NextResponse.json({ error: "opportunity_id and status required" }, { status: 400 });
      }
      db.prepare("UPDATE opportunities SET status = ? WHERE id = ?").run(status, opportunity_id);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    console.error("Admin POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
