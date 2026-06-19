import { NextRequest, NextResponse } from "next/server";
import {
  getPathfinderWeeks,
  getPathfinderWeek,
  createPathfinderWeek,
  updatePathfinderWeekStatus,
  getUser,
  getProfile,
  PathfinderWeekRow,
} from "@/lib/db";
import { generatePathfinderWeek } from "@/lib/ai";

function getUserIdFromRequest(req: NextRequest): string | null {
  const fromCookie = req.cookies.get("tns_user_id")?.value;
  if (fromCookie) return fromCookie;
  return req.nextUrl.searchParams.get("user_id");
}

function parseWeek(row: PathfinderWeekRow) {
  return {
    ...row,
    completed_steps: tryParse(row.completed_steps, []),
  };
}

function tryParse(val: string, fallback: unknown): unknown {
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

// GET /api/pathfinder?user_id=xxx
// Returns all weeks for a user
export async function GET(req: NextRequest) {
  try {
    const userId = getUserIdFromRequest(req);
    if (!userId) {
      return NextResponse.json({ error: "user_id required" }, { status: 400 });
    }

    const user = getUser(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const weeks = getPathfinderWeeks(userId).map(parseWeek);
    return NextResponse.json({ weeks, total: weeks.length });
  } catch (err) {
    console.error("Pathfinder GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// POST /api/pathfinder
// Body: { user_id?, action: "generate" | "update_status", week_number?, status?, feedback?, week_id? }
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userId = body.user_id ?? getUserIdFromRequest(req);

    if (!userId) {
      return NextResponse.json({ error: "user_id required" }, { status: 400 });
    }

    const action = body.action ?? "generate";

    // Update status / feedback on an existing week
    if (action === "update_status") {
      const { week_id, status, feedback } = body as { week_id: string; status: string; feedback?: string };
      if (!week_id || !status) {
        return NextResponse.json({ error: "week_id and status required" }, { status: 400 });
      }
      updatePathfinderWeekStatus(week_id, status, feedback);
      return NextResponse.json({ ok: true });
    }

    // Generate a new week
    const user = getUser(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const profile = getProfile(userId);
    const existingWeeks = getPathfinderWeeks(userId);
    const nextWeekNumber: number = body.week_number ?? existingWeeks.length + 1;

    // Check if week already exists
    const existing = getPathfinderWeek(userId, nextWeekNumber);
    if (existing && action !== "regenerate") {
      return NextResponse.json({ week: parseWeek(existing), generated: false });
    }

    // Gather previous feedback for context
    const lastWeek = existingWeeks[existingWeeks.length - 1];
    const previousFeedback = lastWeek?.feedback ?? null;

    const profileData = {
      name: user.name,
      sector: user.domain,
      goal_path: user.goal_path,
      city: user.city,
      language: user.language,
      headline: profile?.headline ?? null,
      summary: profile?.summary ?? null,
      skills: profile ? tryParse(profile.skills, []) : [],
      sixC: profile ? tryParse(profile.sixC, {}) : {},
    };

    let weekContent;
    try {
      weekContent = await generatePathfinderWeek(profileData, nextWeekNumber, previousFeedback);
    } catch (aiErr) {
      console.error("AI generation failed, using fallback:", aiErr);
      weekContent = {
        title: `Week ${nextWeekNumber}: Keep moving`,
        learning_step: "Pick one free resource from SWAYAM, DIKSHA, or Kaggle and spend 30 minutes on it.",
        practice_step: "Apply one thing you learned in a real task today.",
        reflection_question: "What small win can you celebrate from last week?",
        opportunity_step: "Search for one job or gig that matches your current skill level.",
        capability_tag: "Cur",
        dreyfus_stage: "Adv. Beginner",
      };
    }

    const week = createPathfinderWeek({
      user_id: userId,
      week_number: nextWeekNumber,
      ...weekContent,
    });

    return NextResponse.json({ week: parseWeek(week), generated: true }, { status: 201 });
  } catch (err) {
    console.error("Pathfinder POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
