import { successResponse } from "@/lib/api-response";

/** Cek ketersediaan OAuth — jangan gunakan path /api/auth/providers (reserved NextAuth). */
export async function GET() {
  const googleClientId =
    process.env.AUTH_GOOGLE_ID || process.env.GOOGLE_CLIENT_ID || "";
  const googleClientSecret =
    process.env.AUTH_GOOGLE_SECRET || process.env.GOOGLE_CLIENT_SECRET || "";

  return successResponse({
    google: !!(googleClientId && googleClientSecret),
    credentials: true,
  });
}
