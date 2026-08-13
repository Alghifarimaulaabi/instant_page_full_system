import crypto from "crypto";
import nodemailer from "nodemailer";

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

function createTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "465", 10),
    secure: process.env.SMTP_SECURE !== "false",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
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
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"InstanPage" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
      text,
    });
    return true;
  } catch (error) {
    console.error("[SMTP Email Error]", error);
    return false;
  }
}

export async function sendPasswordResetEmail(email: string, token: string): Promise<boolean> {
  const baseUrl = process.env.AUTH_URL || process.env.NEXTAUTH_URL || "http://localhost:3000";
  const resetUrl = `${baseUrl}/reset-password?token=${token}&email=${encodeURIComponent(email)}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #12352A;">Atur Ulang Kata Sandi InstanPage</h2>
      <p>Halo,</p>
      <p>Kami menerima permintaan untuk mengatur ulang kata sandi akun InstanPage Anda. Klik tombol di bawah ini untuk melanjutkan:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${resetUrl}" style="background-color: #1E9E6A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
          Atur Ulang Kata Sandi
        </a>
      </div>
      <p style="font-size: 12px; color: #666;">Jika Anda tidak merasa melakukan permintaan ini, silakan abaikan email ini.</p>
      <p style="font-size: 12px; color: #999; word-break: break-all;">Link alternatif: ${resetUrl}</p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: "Atur Ulang Kata Sandi Akun InstanPage Anda",
    html,
  });
}

export async function sendVerificationEmail(email: string, token: string): Promise<boolean> {
  const baseUrl = process.env.AUTH_URL || process.env.NEXTAUTH_URL || "http://localhost:3000";
  const verifyUrl = `${baseUrl}/verify-email?token=${token}&email=${encodeURIComponent(email)}`;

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
  });
}

export function generateSecureToken(): string {
  return crypto.randomBytes(32).toString("hex");
}
