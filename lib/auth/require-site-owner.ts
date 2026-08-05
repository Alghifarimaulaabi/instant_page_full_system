import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse } from "@/lib/api-response";

export async function requireSiteOwner(siteId: string) {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      authorized: false as const,
      site: null,
      user: null,
      response: errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401),
    };
  }

  const site = await prisma.site.findUnique({
    where: { id: siteId },
  });

  if (!site) {
    return {
      
      authorized: false as const,
      site: null,
      user: session.user,
      response: errorResponse("NOT_FOUND", "Situs tidak ditemukan", 404),
    };
  }

  if (site.userId !== session.user.id) {
    return {
      authorized: false as const,
      site: null,
      user: session.user,
      response: errorResponse("FORBIDDEN", "Anda tidak memiliki akses ke situs ini", 403),
    };
  }

  return {
    authorized: true as const,
    site,
    user: session.user,
    response: null,
  };
}
