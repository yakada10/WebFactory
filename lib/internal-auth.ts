import type { NextRequest } from "next/server";

export function requireInternalAuth(req: NextRequest) {
  const required = process.env.INTERNAL_API_KEY;

  // If no key set, allow only in dev
  if (!required) {
    if (process.env.NODE_ENV !== "development") {
      throw new Error("INTERNAL_API_KEY not set");
    }
    return;
  }

  const headerKey = req.headers.get("x-internal-key");
  const auth = req.headers.get("authorization"); // "Bearer <key>"
  const bearer = auth?.toLowerCase().startsWith("bearer ") ? auth.slice(7) : null;

  const provided = headerKey ?? bearer;
  if (!provided || provided !== required) {
    throw new Error("Unauthorized");
  }
}