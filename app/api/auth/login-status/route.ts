import { NextRequest } from "next/server";
import { errorResponse, NO_STORE_HEADERS, successResponse } from "@/lib/api-response";
import { extractClientIp } from "@/lib/rate-limit";
import { checkLoginRateLimitStatus } from "@/lib/auth/login-rate-limit";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  try {
    const ip = extractClientIp(req);
    const status = await checkLoginRateLimitStatus(ip);

    const headers = new Headers(status.headers);
    for (const [k, v] of Object.entries(NO_STORE_HEADERS)) {
      headers.set(k, v);
    }

    return successResponse(
      {
        blocked: status.blocked,
        retryAfterSeconds: status.retryAfterSeconds,
        remainingAttempts: status.remainingAttempts,
        resetAt: status.resetAt ? status.resetAt.toISOString() : null,
      },
      200,
      {},
      headers
    );
  } catch (error) {
    console.error("Login status check error:", error);
    return errorResponse(
      "SERVER_ERROR",
      "Gagal memeriksa status batas percobaan login",
      500
    );
  }
}
