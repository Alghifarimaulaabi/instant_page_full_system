import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export async function sendOtpEmail(to: string, code: string) {
  if (process.env.NODE_ENV === "test" || !process.env.SMTP_HOST) {
    console.log(`[TEST/DEV] OTP for ${to}: ${code}`);
    return;
  }
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? "no-reply@instan.page",
      to,
      subject: "Kode verifikasi Instan[page]",
      text: `Kode OTP kamu: ${code}. Berlaku 10 menit.`,
    });
  } catch (err) {
    console.error("Failed to send OTP email:", err);
  }
}
