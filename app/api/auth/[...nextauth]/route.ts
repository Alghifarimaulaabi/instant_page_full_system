import { NextRequest, NextResponse } from "next/server";
import { handlers } from "@/auth";
import { errorResponse, NO_STORE_HEADERS } from "@/lib/api-response";
import { extractClientIp } from "@/lib/rate-limit";
import {
  checkLoginRateLimitStatus,
  LoginRateLimitStatus,
  recordFailedLoginAttempt,
} from "@/lib/auth/login-rate-limit";
import {
  formatLoginRateLimitCode,
  parseLoginRateLimitCode,
} from "@/lib/auth/login-rate-limit-shared";

export const runtime = "nodejs";

export const { GET } = handlers;

function isCredentialsAuthPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "");
  return (
    normalized.endsWith("/callback/credentials") ||
    normalized.endsWith("/signin/credentials")
  );
}

function buildBlockedLoginResponse(
  req: NextRequest,
  status: LoginRateLimitStatus,
  existingRedirectUrl?: string
): NextResponse {
  const retryAfterSeconds = Math.max(1, status.retryAfterSeconds);
  const message = `Terlalu banyak percobaan login gagal. IP Anda diblokir selama ${retryAfterSeconds} detik.`;

  const headers = new Headers(status.headers);
  for (const [k, v] of Object.entries(NO_STORE_HEADERS)) {
    headers.set(k, v);
  }

  if (req.headers.has("X-Auth-Return-Redirect")) {
    const fallbackUrl = new URL("/login", req.nextUrl.origin);
    fallbackUrl.searchParams.set("error", "CredentialsSignin");
    fallbackUrl.searchParams.set("code", formatLoginRateLimitCode(retryAfterSeconds));

    return NextResponse.json(
      {
        url: existingRedirectUrl || fallbackUrl.toString(),
        success: false,
        data: null,
        error: {
          code: "RATE_LIMIT_EXCEEDED",
          message,
          retryAfterSeconds,
        },
      },
      { status: 429, headers }
    );
  }

  return errorResponse(
    "RATE_LIMIT_EXCEEDED",
    message,
    429,
    { retryAfterSeconds },
    headers
  );
}

async function extractRedirectUrlFromResponse(res: Response): Promise<string | null> {
  const location = res.headers.get("location");
  if (location) return location;

  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      const json = (await res.clone().json()) as { url?: unknown } | null;
      if (json && typeof json.url === "string") {
        return json.url;
      }
    } catch {
      return null;
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  if (!isCredentialsAuthPath(req.nextUrl.pathname)) {
    return handlers.POST(req);
  }

  const ip = extractClientIp(req);
  const preStatus = await checkLoginRateLimitStatus(ip);

  if (preStatus.blocked) {
    return buildBlockedLoginResponse(req, preStatus);
  }

  const res = await handlers.POST(req);
  const redirectUrl = await extractRedirectUrlFromResponse(res);

  if (redirectUrl) {
    try {
      const parsed = new URL(redirectUrl, req.nextUrl.origin);
      const errorParam = parsed.searchParams.get("error");
      const codeParam = parsed.searchParams.get("code");
      const rateLimitSeconds = parseLoginRateLimitCode(codeParam);

      if (rateLimitSeconds !== null) {
        const currentStatus = await checkLoginRateLimitStatus(ip);
        const effectiveStatus: LoginRateLimitStatus = currentStatus.blocked
          ? currentStatus
          : {
              ...currentStatus,
              blocked: true,
              retryAfterSeconds: rateLimitSeconds,
              headers: new Headers({
                "X-RateLimit-Limit": currentStatus.headers.get("X-RateLimit-Limit") || "5",
                "X-RateLimit-Remaining": "0",
                "Retry-After": rateLimitSeconds.toString(),
              }),
            };

        return buildBlockedLoginResponse(req, effectiveStatus, redirectUrl);
      }

      if (errorParam === "MissingCSRF") {
        const failStatus = await recordFailedLoginAttempt(ip);
        if (failStatus.blocked) {
          return buildBlockedLoginResponse(req, failStatus);
        }
      }
    } catch {
      // Ignore malformed redirect URL inspection
    }
  }

  return res;
}
