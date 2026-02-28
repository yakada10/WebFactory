import { NextRequest, NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip Next internals / API / files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const rawHost =
    req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
  const hostname = rawHost.toLowerCase().split(":")[0].replace(/^www\./, "");

  // Marketing host(s)
  const platformDomain = (process.env.PLATFORM_DOMAIN ?? "localhost")
    .toLowerCase()
    .replace(/^www\./, "");

  const isPlatform =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === platformDomain ||
    hostname === `www.${platformDomain}`;

  if (isPlatform) return NextResponse.next();

  // Tenant host → rewrite to internal route
  const hostKey = hostname.replaceAll(".", "__"); // safe in URL path
  const url = req.nextUrl.clone();
  url.pathname = `/_sites/${hostKey}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};