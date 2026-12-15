import { NextResponse } from "next/server";
import { verifySession, createSession, cookieOptions, SESSION_COOKIE } from "@/lib/auth";

// Each admin request pushes the 10-minute idle timer forward.
async function renew(res, session) {
  res.cookies.set(SESSION_COOKIE, await createSession(session), cookieOptions);
  return res;
}

// TEMPORARY: true = every visitor is sent to the "Website currently unavailable" page.
// Set to false and redeploy to bring the website back.
const SITE_OFFLINE = true;

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  if (SITE_OFFLINE) {
    if (pathname === "/unavailable") return NextResponse.next();
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Website currently unavailable" }, { status: 503 });
    }
    const url = req.nextUrl.clone();
    url.pathname = "/unavailable";
    url.search = "";
    return NextResponse.redirect(url, 307);
  }
  const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith("/api/admin")) {
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return renew(NextResponse.next(), session);
  }
  if (pathname.startsWith("/admin")) {
    if (!session) {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      if (req.cookies.get(SESSION_COOKIE)?.value) url.searchParams.set("reason", "idle");
      return NextResponse.redirect(url);
    }
    return renew(NextResponse.next(), session);
  }
  if (pathname === "/login" && session) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

// Runs on every page (needed for SITE_OFFLINE). Skips Next.js build files and the site icon.
// Original value, if you want it back: ["/admin/:path*", "/api/admin/:path*", "/login"]
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png).*)"],
};
