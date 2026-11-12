import crypto from "crypto";
import nodemailer from "nodemailer";

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

const SMTP_CONNECTION_TIMEOUT_MS = 8000;
const SMTP_GREETING_TIMEOUT_MS = 8000;
const SMTP_SOCKET_TIMEOUT_MS = 12000;

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

function createTransporter() {
  if (!isSmtpConfigured()) {
    return null;
  }

  const rawPort = process.env.SMTP_PORT?.trim();
  const parsedPort = rawPort ? Number.parseInt(rawPort, 10) : 465;
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;

  const rawSecure = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    rawSecure === "true"
      ? true
      : rawSecure === "false"
        ? false
        : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST!.trim(),
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER!.trim(),
      pass: process.env.SMTP_PASS!.trim(),
    },
    connectionTimeout: SMTP_CONNECTION_TIMEOUT_MS,
    greetingTimeout: SMTP_GREETING_TIMEOUT_MS,
    socketTimeout: SMTP_SOCKET_TIMEOUT_MS,
    tls: {
      minVersion: "TLSv1.2",
    },
  });
}

function normalizeBaseUrl(raw?: string | null): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) {
    return null;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function isLocalhostUrl(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

export function resolveBaseUrl(baseUrlOverride?: string): string {
  const override = normalizeBaseUrl(baseUrlOverride);
  if (override) {
    return override;
  }

  const isVercel = Boolean(process.env.VERCEL);

  const authUrl = normalizeBaseUrl(process.env.AUTH_URL);
  if (authUrl && (!isVercel || !isLocalhostUrl(authUrl))) {
    return authUrl;
  }

  const nextAuthUrl = normalizeBaseUrl(process.env.NEXTAUTH_URL);
  if (nextAuthUrl && (!isVercel || !isLocalhostUrl(nextAuthUrl))) {
    return nextAuthUrl;
  }

  const vercelProdUrl = normalizeBaseUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  const vercelUrl = normalizeBaseUrl(process.env.VERCEL_URL);

  if (process.env.VERCEL_ENV === "preview") {
    if (vercelUrl) return vercelUrl;
    if (vercelProdUrl) return vercelProdUrl;
  }

  if (vercelProdUrl) {
    return vercelProdUrl;
  }

  if (vercelUrl) {
    return vercelUrl;
  }

  return "http://localhost:3000";
}

export async function sendEmail({ to, subject, html, text }: EmailOptions): Promise<boolean> {
  const transporter = createTransporter();

  if (!transporter) {
    console.log("\n==========================================");
    console.log(`[DEV EMAIL SENDER] To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body HTML:\n${html}`);
    if (text) console.log(`Body Text:\n${text}`);
    console.log("==========================================\n");
    return true;
  }

  try {
    const from =
      process.env.SMTP_FROM?.trim() ||
      `"InstanPage" <${process.env.SMTP_USER!.trim()}>`;

    await transporter.sendMail({
      from,
      to,
      subject,
      html,
      text,
    });
    return true;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("[SMTP Email Error]", errorMessage);
    return false;
  } finally {
    if (typeof (transporter as { close?: () => void }).close === "function") {
      (transporter as { close: () => void }).close();
    }
  }
}

export async function sendOtpEmail(email: string, code: string): Promise<boolean> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #12352A;">Kode Verifikasi Instan[page]</h2>
      <p>Halo,</p>
      <p>Gunakan kode OTP berikut untuk memverifikasi permintaan akun Anda (berlaku 10 menit):</p>
      <div style="margin: 24px 0; padding: 16px; background-color: #f4f7f5; border: 1px solid #d7e2dc; border-radius: 8px; text-align: center;">
        <div style="font-size: 28px; font-weight: 800; letter-spacing: 6px; color: #12352A;">${code}</div>
      </div>
      <p style="font-size: 12px; color: #666;">Jika Anda tidak merasa melakukan permintaan ini, silakan abaikan email ini.</p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: "Kode verifikasi Instan[page]",
    html,
    text: `Kode OTP kamu: ${code}. Berlaku 10 menit.`,
  });
}

export async function sendPasswordResetEmail(
  email: string,
  token: string,
  otp?: string,
  baseUrlOverride?: string
): Promise<boolean> {
  const baseUrl = resolveBaseUrl(baseUrlOverride);
  const resetUrl = `${baseUrl}/reset-password?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;

  const otpSection = otp
    ? `
      <div style="margin: 24px 0; padding: 16px; background-color: #f4f7f5; border: 1px solid #d7e2dc; border-radius: 8px; text-align: center;">
        <p style="margin: 0 0 8px; font-size: 13px; color: #475569;">Kode OTP pemulihan akun Anda (berlaku 15 menit):</p>
        <div style="font-size: 28px; font-weight: 800; letter-spacing: 6px; color: #12352A;">${otp}</div>
      </div>
    `
    : "";

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #12352A;">Atur Ulang Kata Sandi InstanPage</h2>
      <p>Halo,</p>
      <p>Kami menerima permintaan untuk mengatur ulang kata sandi akun InstanPage Anda.</p>
      ${otpSection}
      <p>Atau klik tombol di bawah ini untuk langsung mengatur ulang kata sandi:</p>
      <div style="text-align: center; margin: 28px 0;">
        <a href="${resetUrl}" style="background-color: #1E9E6A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
          Atur Ulang Kata Sandi
        </a>
      </div>
      <p style="font-size: 12px; color: #666;">Jika Anda tidak merasa melakukan permintaan ini, silakan abaikan email ini.</p>
      <p style="font-size: 12px; color: #999; word-break: break-all;">Link alternatif: ${resetUrl}</p>
    </div>
  `;

  const text = otp
    ? `Kode OTP atur ulang kata sandi InstanPage Anda: ${otp} (berlaku 15 menit).\nAtau buka tautan berikut: ${resetUrl}`
    : `Atur ulang kata sandi InstanPage Anda melalui tautan berikut: ${resetUrl}`;

  return sendEmail({
    to: email,
    subject: "Atur Ulang Kata Sandi Akun InstanPage Anda",
    html,
    text,
  });
}

export async function sendVerificationEmail(
  email: string,
  token: string,
  baseUrlOverride?: string
): Promise<boolean> {
  const baseUrl = resolveBaseUrl(baseUrlOverride);
  const verifyUrl = `${baseUrl}/verify-email?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #12352A;">Verifikasi Alamat Email Anda</h2>
      <p>Halo,</p>
      <p>Terima kasih telah mendaftar di InstanPage. Silakan verifikasi alamat email Anda dengan mengklik tombol di bawah ini:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${verifyUrl}" style="background-color: #12352A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
          Verifikasi Email Saya
        </a>
      </div>
      <p style="font-size: 12px; color: #666;">Token verifikasi ini berlaku selama 24 jam.</p>
      <p style="font-size: 12px; color: #999; word-break: break-all;">Link alternatif: ${verifyUrl}</p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: "Verifikasi Alamat Email Akun InstanPage",
    html,
    text: `Verifikasi email akun InstanPage Anda melalui tautan berikut: ${verifyUrl}`,
  });
}

export function generateSecureToken(): string {
  return crypto.randomBytes(32).toString("hex");
}
