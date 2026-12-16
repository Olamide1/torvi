import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/db/models/User";
import { verifySession } from "@/lib/auth/session";
import "@/lib/db/models/Track";
import "@/lib/db/models/Archetype";

/** A user may read or edit only their own record. Admins may read any. Returns an error response or null. */
async function authorize(id: string): Promise<NextResponse | null> {
  const session = await verifySession();
  if (!session) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  if (session.userId !== id && !session.isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return null;
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const denied = await authorize(id);
    if (denied) return denied;
    await connectDB();
    const user = await User.findById(id)
      .populate("trackId", "name slug description")
      .populate("archetypeId", "name slug description")
      .select("-attribution -marketing") // internal marketing data is never exposed on this public route
      .lean();
    if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ user });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("GET /api/users/[id] error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const denied = await authorize(id);
    if (denied) return denied;
    await connectDB();
    const body = await req.json();
    // Anonymous callers may only change profile fields — never billing/learning state.
    const allowed = ["archetypeId", "fullName", "timezone"] as const;
    const patch: Record<string, unknown> = {};
    for (const k of allowed) if (k in body) patch[k] = body[k];
    const user = await User.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true }).lean();
    if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ user });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // Nothing in the app calls this. Deleting a user is an admin action only.
    const session = await verifySession();
    if (!session?.isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    await connectDB();
    const { id } = await params;
    const user = await User.findByIdAndDelete(id).lean();
    if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
