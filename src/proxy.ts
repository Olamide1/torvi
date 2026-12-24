import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "torvi_session";

/** Checks the cookie's signature, not just its contents. Returns null for a missing, forged or expired token. */
async function readSession(token: string | undefined): Promise<{ isAdmin: boolean } | null> {
  const secret = process.env.SESSION_SECRET;
  if (!token || !secret) return null; // no secret configured: fail closed
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
    return { isAdmin: payload.isAdmin === true };
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  // Skip all auth checks in local development
  if (process.env.NODE_ENV === "development") {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  const session = await readSession(request.cookies.get(COOKIE_NAME)?.value);

  // API admin routes → 401 JSON (no redirect)
  if (pathname.startsWith("/api/admin")) {
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!session.isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.next();
  }

  // Admin page → redirect if not authenticated or not admin
  if (pathname.startsWith("/admin")) {
    if (!session) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    if (!session.isAdmin) {
      const url = request.nextUrl.clone();
      url.pathname = "/forbidden";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // Learner pages → redirect if not authenticated
  if (!session) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/hub/:path*", "/mission/:path*", "/admin/:path*", "/api/admin/:path*"],
};
