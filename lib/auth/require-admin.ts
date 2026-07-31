import { auth } from "@/auth";
import { errorResponse } from "@/lib/api-response";

export async function requireAdmin() {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      authorized: false as const,
      user: null,
      response: errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401),
    };
  }

  if (session.user.role !== "superadmin") {
    return {
      authorized: false as const,
      user: session.user,
      response: errorResponse("FORBIDDEN", "Akses ditolak: Membutuhkan hak akses Superadmin", 403),
    };
  }

  return {
    authorized: true as const,
    user: session.user,
    response: null,
  };
}
