import { NextRequest, NextResponse } from "next/server";
import { createFeedback, updatePathfinderWeekStatus, getUser, getDb } from "@/lib/db";

// POST /api/feedback
// Body: { user_id?, week_id?, rating?, comment?, pathfinder_feedback? }
// pathfinder_feedback: "helpful" | "hard" | "off-topic" — updates the week's feedback column too
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const userId = body.user_id ?? req.cookies.get("tns_user_id")?.value;
    if (!userId) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const user = getUser(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Validate rating if provided
    if (body.rating !== undefined && (body.rating < 1 || body.rating > 5)) {
      return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 });
    }

    const fb = createFeedback({
      user_id: userId,
      week_id: body.week_id,
      rating: body.rating,
      comment: body.comment,
    });

    // If there's a pathfinder week feedback value, update that week's feedback field too
    if (body.week_id && body.pathfinder_feedback) {
      const validFeedback = ["helpful", "hard", "off-topic"];
      if (!validFeedback.includes(body.pathfinder_feedback)) {
        return NextResponse.json({ error: `pathfinder_feedback must be one of: ${validFeedback.join(", ")}` }, { status: 400 });
      }
      updatePathfinderWeekStatus(body.week_id, "completed", body.pathfinder_feedback);
    }

    return NextResponse.json({ feedback: fb }, { status: 201 });
  } catch (err) {
    console.error("Feedback POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// GET /api/feedback?user_id=xxx
export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get("user_id") ?? req.cookies.get("tns_user_id")?.value;
    if (!userId) {
      return NextResponse.json({ error: "user_id required" }, { status: 400 });
    }

    const db = getDb();
    const feedbackList = db
      .prepare("SELECT * FROM feedback WHERE user_id = ? ORDER BY created_at DESC")
      .all(userId);

    return NextResponse.json({ feedback: feedbackList, total: feedbackList.length });
  } catch (err) {
    console.error("Feedback GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
