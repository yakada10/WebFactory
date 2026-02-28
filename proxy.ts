import { NextRequest, NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;

export default function proxy(req: NextRequest) {
  const url = req.nextUrl;
  const pathname = url.pathname;

  // Skip Next internals, API, public files, and already rewritten tenant paths
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_sites") ||
    pathname === "/favicon.ico" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const host = (req.headers.get("host") ?? "").toLowerCase();
  const hostname = host.split(":")[0]; // remove :3000

  // Marketing hosts (no tenant rewrite)
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return NextResponse.next();
  }

  // ✅ Rewrite EVERYTHING for tenant hosts (so /contact works)
  const rewriteUrl = req.nextUrl.clone();
  rewriteUrl.pathname = `/_sites/${hostname}${pathname}`;

  return NextResponse.rewrite(rewriteUrl);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};