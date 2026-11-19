import type { PrismaClient } from "@/app/generated/prisma/client";
import type { Adapter, AdapterAccount, AdapterUser } from "next-auth/adapters";
import { PrismaAdapter } from "@auth/prisma-adapter";

function toAdapterUser<
  T extends {
    id: string;
    email: string;
    name: string | null;
    emailVerified: Date | null;
  },
>(user: T): T & AdapterUser {
  return {
    ...user,
    emailVerified: user.emailVerified ?? null,
    image: null,
  };
}

export function sanitizeAdapterUserCreateInput(data: Partial<AdapterUser>) {
  const email = (data.email ?? "").toLowerCase().trim();
  const fallbackName = email.includes("@") ? email.split("@")[0] : "User";
  const rawName = typeof data.name === "string" ? data.name.trim() : "";

  return {
    email,
    name: rawName || fallbackName,
    emailVerified: data.emailVerified ?? null,
  };
}

export function sanitizeAdapterUserUpdateInput(data: Partial<AdapterUser>) {
  const updateData: {
    email?: string;
    name?: string | null;
    emailVerified?: Date | null;
  } = {};

  if (typeof data.email === "string" && data.email.trim()) {
    updateData.email = data.email.toLowerCase().trim();
  }
  if (data.name !== undefined) {
    updateData.name = typeof data.name === "string" ? data.name.trim() || null : null;
  }
  if (data.emailVerified !== undefined) {
    updateData.emailVerified = data.emailVerified;
  }

  return updateData;
}

function sanitizeAccountInput(data: AdapterAccount) {
  return {
    userId: data.userId,
    type: data.type,
    provider: data.provider,
    providerAccountId: data.providerAccountId,
    refresh_token: data.refresh_token ?? null,
    access_token: data.access_token ?? null,
    expires_at: typeof data.expires_at === "number" ? data.expires_at : null,
    token_type: data.token_type ?? null,
    scope: data.scope ?? null,
    id_token: data.id_token ?? null,
    session_state:
      typeof data.session_state === "string" ? data.session_state : null,
  };
}

/**
 * Wraps PrismaAdapter to whitelist User/Account columns supported by prisma/schema.prisma.
 * Prevents PrismaClientValidationError when OAuth providers (e.g. Google) supply `image`
 * or extra token attributes that are not columns in the database schema.
 */
export function createSanitizedPrismaAdapter(prismaClient: PrismaClient): Adapter {
  const baseAdapter = PrismaAdapter(prismaClient);

  return {
    ...baseAdapter,

    async createUser(data) {
      const sanitized = sanitizeAdapterUserCreateInput(data);
      const created = await prismaClient.user.create({
        data: sanitized,
      });
      return toAdapterUser(created);
    },

    async getUser(id) {
      const user = await prismaClient.user.findUnique({
        where: { id },
      });
      return user ? toAdapterUser(user) : null;
    },

    async getUserByEmail(email) {
      const trimmed = email.trim();
      const normalized = trimmed.toLowerCase();

      const exact = await prismaClient.user.findUnique({
        where: { email: normalized },
      });
      if (exact) return toAdapterUser(exact);

      if (trimmed !== normalized) {
        const insensitive = await prismaClient.user.findFirst({
          where: { email: { equals: trimmed, mode: "insensitive" } },
        });
        if (insensitive) return toAdapterUser(insensitive);
      }

      return null;
    },

    async getUserByAccount(providerAccountId) {
      const account = await prismaClient.account.findUnique({
        where: { provider_providerAccountId: providerAccountId },
        include: { user: true },
      });
      return account?.user ? toAdapterUser(account.user) : null;
    },

    async updateUser({ id, ...data }) {
      const sanitized = sanitizeAdapterUserUpdateInput(data);
      if (Object.keys(sanitized).length === 0) {
        const existing = await prismaClient.user.findUniqueOrThrow({
          where: { id },
        });
        return toAdapterUser(existing);
      }

      const updated = await prismaClient.user.update({
        where: { id },
        data: sanitized,
      });
      return toAdapterUser(updated);
    },

    async linkAccount(data) {
      await prismaClient.account.create({
        data: sanitizeAccountInput(data),
      });
    },
  };
}
