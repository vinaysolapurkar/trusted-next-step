import { NextRequest, NextResponse } from "next/server";
import { getProfile, updateProfile, getUser, updateUser } from "@/lib/db";

function getUserIdFromRequest(req: NextRequest): string | null {
  // Prefer cookie session, fall back to query param for demo
  const fromCookie = req.cookies.get("tns_user_id")?.value;
  if (fromCookie) return fromCookie;
  const fromQuery = req.nextUrl.searchParams.get("user_id");
  return fromQuery ?? null;
}

// GET /api/profile?user_id=xxx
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

    const profile = getProfile(userId);
    const { password_hash: _ph, ...safeUser } = user;
    void _ph;

    // Parse JSON fields
    const profileParsed = profile
      ? {
          ...profile,
          skills: tryParse(profile.skills, []),
          sixC: tryParse(profile.sixC, {}),
          sixCb: tryParse(profile.sixCb, {}),
          threeI: tryParse(profile.threeI, {}),
          trainings: tryParse(profile.trainings, []),
          activity_log: tryParse(profile.activity_log, []),
        }
      : null;

    return NextResponse.json({ user: safeUser, profile: profileParsed });
  } catch (err) {
    console.error("Profile GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// PUT /api/profile
// Body: { user_id?, ...profile fields, ...user fields }
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const userId = body.user_id ?? getUserIdFromRequest(req);

    if (!userId) {
      return NextResponse.json({ error: "user_id required" }, { status: 400 });
    }

    const user = getUser(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Split user fields vs profile fields
    const userFields = ["name", "language", "education", "job_status", "domain", "interests", "tech_comfort", "confidence", "goal_path", "geography", "city", "tier", "plan"];
    const profileFields = ["headline", "summary", "before_text", "after_text", "sector", "age", "skills", "sixC", "sixCb", "threeI", "trainings", "activity_log", "employer_insight", "avatar_color"];

    const userUpdates: Record<string, unknown> = {};
    const profileUpdates: Record<string, unknown> = {};

    for (const [k, v] of Object.entries(body)) {
      if (k === "user_id") continue;
      if (userFields.includes(k)) userUpdates[k] = v;
      if (profileFields.includes(k)) profileUpdates[k] = v;
    }

    if (Object.keys(userUpdates).length > 0) {
      updateUser(userId, userUpdates as Parameters<typeof updateUser>[1]);
    }

    if (Object.keys(profileUpdates).length > 0) {
      updateProfile(userId, profileUpdates as Parameters<typeof updateProfile>[1]);
    }

    const updatedUser = getUser(userId)!;
    const updatedProfile = getProfile(userId);
    const { password_hash: _ph, ...safeUser } = updatedUser;
    void _ph;

    const profileParsed = updatedProfile
      ? {
          ...updatedProfile,
          skills: tryParse(updatedProfile.skills, []),
          sixC: tryParse(updatedProfile.sixC, {}),
          sixCb: tryParse(updatedProfile.sixCb, {}),
          threeI: tryParse(updatedProfile.threeI, {}),
          trainings: tryParse(updatedProfile.trainings, []),
          activity_log: tryParse(updatedProfile.activity_log, []),
        }
      : null;

    return NextResponse.json({ user: safeUser, profile: profileParsed });
  } catch (err) {
    console.error("Profile PUT error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

function tryParse(val: string, fallback: unknown): unknown {
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}
