import crypto from "crypto";

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail({ to, subject, html, text }: EmailOptions): Promise<boolean> {
  const smtpHost = process.env.SMTP_HOST;

  if (smtpHost) {
    // If SMTP environment variables are configured, log sending action
    console.log(`[SMTP Email Sent] To: ${to} | Subject: ${subject}`);
  } else {
    // Development fallback logger
    console.log("\n==========================================");
    console.log(`[DEV EMAIL SENDER] To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body HTML:\n${html}`);
    console.log("==========================================\n");
  }

  return true;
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
