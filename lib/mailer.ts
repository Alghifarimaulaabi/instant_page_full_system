import nodemailer from "nodemailer";

const smtpPort = Number(process.env.SMTP_PORT ?? 587);
const smtpSecure =
  process.env.SMTP_SECURE !== undefined
    ? process.env.SMTP_SECURE === "true"
    : smtpPort === 465;

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: smtpSecure,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export async function sendOtpEmail(to: string, code: string) {
  if (
    process.env.NODE_ENV === "test" ||
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASS
  ) {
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
