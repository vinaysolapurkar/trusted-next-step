import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getUser, createUser } from "@/lib/db";

// POST /api/auth
// Body: { action: "login" | "register", email, password, name? }
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, email, password, name } = body as {
      action: string;
      email: string;
      password: string;
      name?: string;
    };

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    if (action === "register") {
      if (!name) {
        return NextResponse.json({ error: "Name is required for registration" }, { status: 400 });
      }

      const existing = getUser(email);
      if (existing) {
        return NextResponse.json({ error: "Email already registered" }, { status: 409 });
      }

      const password_hash = bcrypt.hashSync(password, 10);
      const user = createUser({
        name,
        email,
        password_hash,
        language: body.language ?? "en",
        city: body.city ?? undefined,
        goal_path: body.goal_path ?? "employment",
        plan: "free",
      });

      // Return user without password_hash
      const { password_hash: _ph, ...safeUser } = user;
      void _ph;
      return NextResponse.json({ user: safeUser }, { status: 201 });
    }

    if (action === "login") {
      const user = getUser(email);
      if (!user) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }

      const valid = bcrypt.compareSync(password, user.password_hash);
      if (!valid) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }

      const { password_hash: _ph, ...safeUser } = user;
      void _ph;

      const response = NextResponse.json({ user: safeUser });
      response.cookies.set("tns_user_id", user.id, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30, // 30 days
        path: "/",
      });
      return response;
    }

    return NextResponse.json({ error: "Invalid action. Use 'login' or 'register'" }, { status: 400 });
  } catch (err) {
    console.error("Auth error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// GET /api/auth - check current session
export async function GET(req: NextRequest) {
  try {
    const userId = req.cookies.get("tns_user_id")?.value;
    if (!userId) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const user = getUser(userId);
    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const { password_hash: _ph, ...safeUser } = user;
    void _ph;
    return NextResponse.json({ user: safeUser });
  } catch (err) {
    console.error("Auth GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// DELETE /api/auth - logout
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("tns_user_id", "", { maxAge: 0, path: "/" });
  return response;
}
