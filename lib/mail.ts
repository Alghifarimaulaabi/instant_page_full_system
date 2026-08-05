import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "465"),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendLeadNotificationEmail(
  ownerEmail: string,
  siteTitle: string,
  lead: { name: string; phone: string; message: string; payload?: any }
) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log("⚠️ SMTP tidak dikonfigurasi, mengabaikan email notifikasi.");
    return false;
  }

  const phoneStr = lead.phone ? lead.phone.replace(/[^0-9]/g, "") : "";
  const waLink = phoneStr ? `https://wa.me/${phoneStr}` : "#";

  const mailOptions = {
    from: process.env.SMTP_FROM || `"Instanpage Notifikasi" <${process.env.SMTP_USER}>`,
    to: ownerEmail,
    subject: `[Lead Baru] Situs "${siteTitle}" - ${lead.name}`,
    html: `
      <h2>Anda mendapat prospek / pesan baru!</h2>
      <p>Seseorang baru saja mengisi form pada landing page Anda: <b>${siteTitle}</b></p>
      
      <div style="background-color: #f9fafb; padding: 16px; border-radius: 8px; margin: 16px 0;">
        <p><strong>Nama:</strong> ${lead.name}</p>
        <p><strong>Nomor HP:</strong> ${lead.phone}</p>
        <p><strong>Pesan:</strong> ${lead.message || "-"}</p>
      </div>

      ${phoneStr ? `<a href="${waLink}" style="display:inline-block;background-color:#10b981;color:white;padding:10px 16px;text-decoration:none;border-radius:6px;font-weight:bold;">Balas via WhatsApp</a>` : ""}
      
      <p style="margin-top: 24px; font-size: 12px; color: #6b7280;">
        Pesan ini dikirim secara otomatis oleh sistem Instanpage.
      </p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Gagal mengirim email notifikasi lead:", error);
    return false;
  }
}
