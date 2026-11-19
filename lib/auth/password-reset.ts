import crypto from "crypto";
import bcrypt from "bcryptjs";
import { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { generateSecureToken } from "@/lib/email";
import { logActivity } from "@/lib/activity-logger";
import { checkPersistentRateLimit } from "@/lib/rate-limit";

export const OTP_TTL_MS = 15 * 60 * 1000; // 15 minutes
export const RESET_LINK_TTL_MS = 60 * 60 * 1000; // 1 hour
export const OTP_COOLDOWN_MS = 60 * 1000; // 60 seconds
export const FORGOT_PASSWORD_HOURLY_LIMIT = 5;
export const FORGOT_PASSWORD_WINDOW_MS = 60 * 60 * 1000; // 1 hour
export const OTP_VERIFY_IP_LIMIT = 20;
export const OTP_VERIFY_IP_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const MAX_OTP_ATTEMPTS = 5;
export const MAX_OTP_GENERATION_RETRIES = 5;

export function getResetLinkIdentifier(email: string): string {
  return `forgot-password:${email.toLowerCase().trim()}`;
}

export function generateNumericOtp(): string {
  return crypto.randomInt(100000, 1000000).toString();
}

export function timingSafeEqualSecret(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isUniqueConstraintError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return error.code === "P2002";
  }
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2002"
  );
}

export function isRecordNotFoundError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return error.code === "P2025";
  }
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2025"
  );
}

export type ForgotPasswordRateLimitCheck =
  | { allowed: true; headers: Headers }
  | {
      allowed: false;
      code: "OTP_COOLDOWN" | "RATE_LIMIT_EXCEEDED";
      message: string;
      retryAfterSeconds: number;
      headers: Headers;
    };

export async function enforceForgotPasswordRateLimit(
  email: string,
  ip: string,
  now?: Date
): Promise<ForgotPasswordRateLimitCheck> {
  const normalizedEmail = email.toLowerCase().trim();

  // Check IP quota first so a rate-limited IP cannot exhaust a victim email's quota.
  const ipLimit = await checkPersistentRateLimit({
    scope: "forgot-password:ip",
    identifier: ip,
    limit: FORGOT_PASSWORD_HOURLY_LIMIT,
    windowMs: FORGOT_PASSWORD_WINDOW_MS,
    cooldownMs: 0,
    now,
  });

  if (!ipLimit.success) {
    return {
      allowed: false,
      code: "RATE_LIMIT_EXCEEDED",
      message: `Terlalu banyak permintaan reset kata sandi. Silakan coba lagi dalam ${ipLimit.retryAfterSeconds} detik.`,
      retryAfterSeconds: ipLimit.retryAfterSeconds,
      headers: ipLimit.headers,
    };
  }

  const emailLimit = await checkPersistentRateLimit({
    scope: "forgot-password:email",
    identifier: normalizedEmail,
    limit: FORGOT_PASSWORD_HOURLY_LIMIT,
    windowMs: FORGOT_PASSWORD_WINDOW_MS,
    cooldownMs: OTP_COOLDOWN_MS,
    now,
  });

  if (!emailLimit.success) {
    if (emailLimit.reason === "COOLDOWN") {
      return {
        allowed: false,
        code: "OTP_COOLDOWN",
        message: `Mohon tunggu ${emailLimit.retryAfterSeconds} detik sebelum meminta kode OTP baru.`,
        retryAfterSeconds: emailLimit.retryAfterSeconds,
        headers: emailLimit.headers,
      };
    }

    return {
      allowed: false,
      code: "RATE_LIMIT_EXCEEDED",
      message:
        "Batas maksimal 5 permintaan reset kata sandi per jam untuk email ini telah tercapai. Silakan coba lagi nanti.",
      retryAfterSeconds: emailLimit.retryAfterSeconds,
      headers: emailLimit.headers,
    };
  }

  return {
    allowed: true,
    headers: emailLimit.headers,
  };
}

export async function issuePasswordResetTokens(
  email: string,
  options?: {
    includeLinkToken?: boolean;
    otpTtlMs?: number;
    linkTtlMs?: number;
    now?: Date;
  }
): Promise<{ otp: string; token: string | null }> {
  const normalizedEmail = email.toLowerCase().trim();
  const includeLinkToken = options?.includeLinkToken ?? true;
  const otpTtlMs = options?.otpTtlMs ?? OTP_TTL_MS;
  const linkTtlMs = options?.linkTtlMs ?? RESET_LINK_TTL_MS;
  const currentNow = options?.now ?? new Date();

  const linkIdentifier = getResetLinkIdentifier(normalizedEmail);
  const targetIdentifiers = includeLinkToken
    ? [normalizedEmail, linkIdentifier]
    : [normalizedEmail];

  for (let attempt = 0; attempt < MAX_OTP_GENERATION_RETRIES; attempt++) {
    const otp = generateNumericOtp();
    const token = includeLinkToken ? generateSecureToken() : null;
    const otpExpires = new Date(currentNow.getTime() + otpTtlMs);
    const linkExpires = new Date(currentNow.getTime() + linkTtlMs);

    const dataToCreate = includeLinkToken
      ? [
          {
            identifier: normalizedEmail,
            token: otp,
            expires: otpExpires,
            attempts: 0,
            createdAt: currentNow,
          },
          {
            identifier: linkIdentifier,
            token: token!,
            expires: linkExpires,
            attempts: 0,
            createdAt: currentNow,
          },
        ]
      : [
          {
            identifier: normalizedEmail,
            token: otp,
            expires: otpExpires,
            attempts: 0,
            createdAt: currentNow,
          },
        ];

    try {
      await prisma.$transaction(async (tx) => {
        await tx.verificationToken.deleteMany({
          where: { identifier: { in: targetIdentifiers } },
        });
        await tx.verificationToken.createMany({
          data: dataToCreate,
        });
      });

      return { otp, token };
    } catch (error) {
      if (isUniqueConstraintError(error) && attempt < MAX_OTP_GENERATION_RETRIES - 1) {
        continue;
      }
      throw error;
    }
  }

  throw new Error("Gagal membuat token OTP unik setelah beberapa percobaan");
}

export async function clearPasswordResetTokens(email: string): Promise<void> {
  const normalizedEmail = email.toLowerCase().trim();
  await prisma.verificationToken.deleteMany({
    where: {
      identifier: { in: [normalizedEmail, getResetLinkIdentifier(normalizedEmail)] },
    },
  });
}

type FailureResult = {
  ok: false;
  status: number;
  code: string;
  message: string;
};

async function incrementFailedAttempt(
  identifier: string,
  token: string,
  isOtp: boolean
): Promise<FailureResult> {
  try {
    const updated = await prisma.verificationToken.update({
      where: {
        identifier_token: { identifier, token },
      },
      data: {
        attempts: { increment: 1 },
      },
      select: {
        attempts: true,
      },
    });

    if (updated.attempts >= MAX_OTP_ATTEMPTS) {
      await prisma.verificationToken.deleteMany({
        where: { identifier },
      });
      return {
        ok: false,
        status: 429,
        code: "OTP_MAX_ATTEMPTS",
        message: isOtp
          ? "Terlalu banyak percobaan OTP salah. Kode OTP telah dinonaktifkan, silakan minta kode baru."
          : "Terlalu banyak percobaan token salah. Silakan minta tautan reset baru.",
      };
    }

    const remaining = MAX_OTP_ATTEMPTS - updated.attempts;
    return {
      ok: false,
      status: 400,
      code: isOtp ? "INVALID_OTP" : "INVALID_TOKEN",
      message: isOtp
        ? `Kode OTP salah. Sisa percobaan: ${remaining} kali.`
        : `Token reset atau kode OTP tidak valid. Sisa percobaan: ${remaining} kali.`,
    };
  } catch (error) {
    if (isRecordNotFoundError(error)) {
      return {
        ok: false,
        status: 400,
        code: isOtp ? "INVALID_OTP" : "INVALID_TOKEN",
        message: isOtp
          ? "Kode OTP salah atau sudah tidak berlaku."
          : "Token reset atau kode OTP tidak valid atau tidak ditemukan.",
      };
    }
    throw error;
  }
}

export async function verifyOtpCode(
  email: string,
  otp: string,
  now?: Date
): Promise<{ ok: true } | FailureResult> {
  const normalizedEmail = email.toLowerCase().trim();
  const cleanOtp = otp.trim();
  const currentNow = now ?? new Date();

  const record = await prisma.verificationToken.findFirst({
    where: { identifier: normalizedEmail },
    orderBy: { createdAt: "desc" },
  });

  if (!record) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_OTP",
      message: "Kode OTP salah atau sudah kadaluarsa.",
    };
  }

  if (record.expires <= currentNow) {
    await prisma.verificationToken.deleteMany({
      where: { identifier: normalizedEmail },
    });
    return {
      ok: false,
      status: 400,
      code: "OTP_EXPIRED",
      message: "Kode OTP sudah kadaluarsa. Silakan minta kode baru.",
    };
  }

  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    await prisma.verificationToken.deleteMany({
      where: { identifier: normalizedEmail },
    });
    return {
      ok: false,
      status: 429,
      code: "OTP_MAX_ATTEMPTS",
      message:
        "Terlalu banyak percobaan OTP salah. Kode OTP telah dinonaktifkan, silakan minta kode baru.",
    };
  }

  if (timingSafeEqualSecret(cleanOtp, record.token)) {
    return { ok: true };
  }

  return incrementFailedAttempt(record.identifier, record.token, true);
}

export async function resetPasswordWithSecret(params: {
  email: string;
  secretCode: string;
  newPassword: string;
  now?: Date;
}): Promise<{ ok: true } | FailureResult> {
  const normalizedEmail = params.email.toLowerCase().trim();
  const secretCode = params.secretCode.trim();
  const linkIdentifier = getResetLinkIdentifier(normalizedEmail);
  const candidateIdentifiers = [normalizedEmail, linkIdentifier];
  const currentNow = params.now ?? new Date();

  const records = await prisma.verificationToken.findMany({
    where: {
      identifier: { in: candidateIdentifiers },
    },
  });

  if (records.length === 0) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_TOKEN",
      message: "Token reset atau kode OTP tidak valid atau tidak ditemukan.",
    };
  }

  const matched = records.find((record) =>
    timingSafeEqualSecret(secretCode, record.token)
  );

  if (!matched) {
    const activeOtpRecord = records.find(
      (r) => r.identifier === normalizedEmail && r.expires > currentNow
    );
    const activeLinkRecord = records.find(
      (r) => r.identifier === linkIdentifier && r.expires > currentNow
    );

    if (!activeOtpRecord && !activeLinkRecord) {
      await prisma.verificationToken.deleteMany({
        where: {
          identifier: { in: candidateIdentifiers },
          expires: { lte: currentNow },
        },
      });
      return {
        ok: false,
        status: 400,
        code: "TOKEN_EXPIRED",
        message: "Token atau kode OTP telah kedaluwarsa. Silakan minta ulang kode reset.",
      };
    }

    const looksLikeOtp = /^\d{6}$/.test(secretCode);
    const targetRecord =
      looksLikeOtp && activeOtpRecord
        ? activeOtpRecord
        : activeOtpRecord && !activeLinkRecord
          ? activeOtpRecord
          : activeLinkRecord!;

    const isOtpTarget = targetRecord.identifier === normalizedEmail;
    const failedResult = await incrementFailedAttempt(
      targetRecord.identifier,
      targetRecord.token,
      isOtpTarget
    );

    if (failedResult.status === 429) {
      return failedResult;
    }

    return {
      ok: false,
      status: 400,
      code: "INVALID_TOKEN",
      message: failedResult.message,
    };
  }

  if (matched.expires <= currentNow) {
    await prisma.verificationToken.deleteMany({
      where: {
        identifier: { in: candidateIdentifiers },
        expires: { lte: currentNow },
      },
    });
    return {
      ok: false,
      status: 400,
      code: "TOKEN_EXPIRED",
      message: "Token atau kode OTP telah kedaluwarsa. Silakan minta ulang kode reset.",
    };
  }

  if (matched.attempts >= MAX_OTP_ATTEMPTS) {
    await prisma.verificationToken.deleteMany({
      where: { identifier: matched.identifier },
    });
    return {
      ok: false,
      status: 429,
      code: "OTP_MAX_ATTEMPTS",
      message:
        "Terlalu banyak percobaan OTP salah. Silakan minta kode reset baru.",
    };
  }

  const passwordHash = await bcrypt.hash(params.newPassword, 10);

  const txResult = await prisma.$transaction(async (tx) => {
    const claimed = await tx.verificationToken.deleteMany({
      where: {
        identifier: matched.identifier,
        token: matched.token,
        expires: { gt: params.now ?? new Date() },
        attempts: { lt: MAX_OTP_ATTEMPTS },
      },
    });

    if (claimed.count === 0) {
      return {
        ok: false as const,
        status: 400,
        code: "INVALID_TOKEN",
        message: "Token reset atau kode OTP sudah digunakan atau kedaluwarsa.",
      };
    }

    const user =
      (await tx.user.findUnique({ where: { email: normalizedEmail } })) ||
      (await tx.user.findFirst({
        where: { email: { equals: normalizedEmail, mode: "insensitive" } },
      }));

    if (!user) {
      return {
        ok: false as const,
        status: 404,
        code: "USER_NOT_FOUND",
        message: "Pengguna tidak ditemukan",
      };
    }

    await tx.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    await tx.verificationToken.deleteMany({
      where: { identifier: { in: candidateIdentifiers } },
    });

    return {
      ok: true as const,
      userId: user.id,
      userEmail: user.email,
    };
  });

  if (!txResult.ok) {
    return txResult;
  }

  await logActivity(txResult.userId, "PASSWORD_RESET", {
    email: txResult.userEmail,
  });

  return { ok: true };
}
