import NextAuth, { CredentialsSignin } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSanitizedPrismaAdapter } from "@/lib/auth/adapter";
import { extractClientIp } from "@/lib/rate-limit";
import {
  checkLoginRateLimitStatus,
  clearLoginAttempts,
  recordFailedLoginAttempt,
} from "@/lib/auth/login-rate-limit";
import { formatLoginRateLimitCode } from "@/lib/auth/login-rate-limit-shared";

export class LoginRateLimitError extends CredentialsSignin {
  constructor(retryAfterSeconds: number) {
    super("Terlalu banyak percobaan login gagal. IP Anda diblokir sementara selama 2 menit.");
    this.code = formatLoginRateLimitCode(retryAfterSeconds);
  }
}

export async function authorizeCredentials(
  credentials: Partial<Record<"email" | "password", unknown>> | undefined,
  req: Pick<Request, "headers">
) {
  const ip = extractClientIp(req);
  const blockStatus = await checkLoginRateLimitStatus(ip);

  if (blockStatus.blocked) {
    throw new LoginRateLimitError(blockStatus.retryAfterSeconds);
  }

  if (!credentials?.email || !credentials?.password) {
    const failStatus = await recordFailedLoginAttempt(ip);
    if (failStatus.blocked) {
      throw new LoginRateLimitError(failStatus.retryAfterSeconds);
    }
    return null;
  }

  const email = String(credentials.email).toLowerCase().trim();
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user || !user.passwordHash) {
    const failStatus = await recordFailedLoginAttempt(ip);
    if (failStatus.blocked) {
      throw new LoginRateLimitError(failStatus.retryAfterSeconds);
    }
    return null;
  }

  const isPasswordMatch = await bcrypt.compare(
    String(credentials.password),
    user.passwordHash
  );

  if (!isPasswordMatch) {
    const failStatus = await recordFailedLoginAttempt(ip);
    if (failStatus.blocked) {
      throw new LoginRateLimitError(failStatus.retryAfterSeconds);
    }
    return null;
  }

  await clearLoginAttempts(ip);

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
}

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      image?: string | null;
      role?: string;
    };
  }
}

const googleClientId = (
  process.env.AUTH_GOOGLE_ID ||
  process.env.GOOGLE_CLIENT_ID ||
  ""
).trim();
const googleClientSecret = (
  process.env.AUTH_GOOGLE_SECRET ||
  process.env.GOOGLE_CLIENT_SECRET ||
  ""
).trim();

const providers = [
  ...(googleClientId && googleClientSecret
    ? [
        GoogleProvider({
          clientId: googleClientId,
          clientSecret: googleClientSecret,
          allowDangerousEmailAccountLinking: true,
          profile(profile) {
            const email = (profile.email || "").toLowerCase().trim();
            const fallbackName = email.includes("@") ? email.split("@")[0] : "Pengguna";
            return {
              id: profile.sub,
              name: profile.name?.trim() || fallbackName,
              email,
            };
          },
        }),
      ]
    : []),
  CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        return authorizeCredentials(credentials, req);
      },
    }),
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: createSanitizedPrismaAdapter(prisma),
  session: { strategy: "jwt" },
  trustHost: true,
  providers,
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        const email = (profile?.email || user?.email || "").toLowerCase().trim();
        if (!email) return false;
        if (profile && profile.email_verified === false) {
          return false;
        }
        return true;
      }
      return true;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      if (url.startsWith(baseUrl)) return url;
      return `${baseUrl}/dashboard`;
    },
    async jwt({ token, user, account }) {
      if (user?.id) {
        token.id = user.id;
        const userRole = (user as { role?: string }).role;
        if (userRole) {
          token.role = userRole;
        }
      } else if (account && token.email && !token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { email: String(token.email).toLowerCase().trim() },
          select: { id: true, role: true },
        });
        if (dbUser) {
          token.id = dbUser.id;
          token.role = dbUser.role;
        }
      }
      if (token.id && !token.role) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { role: true },
        });
        if (dbUser) {
          token.role = dbUser.role;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string) || "user";
      }
      return session;
    },
  },
  events: {
    async linkAccount({ user, account, profile }) {
      const emailVerified = (profile as { email_verified?: boolean } | undefined)?.email_verified;
      if (account.provider === "google" && emailVerified && user.id) {
        await prisma.user
          .updateMany({
            where: { id: user.id, emailVerified: null },
            data: { emailVerified: new Date() },
          })
          .catch(() => {});
      }
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  secret:
    process.env.AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    "dev-secret-key-change-me-in-production",
});
