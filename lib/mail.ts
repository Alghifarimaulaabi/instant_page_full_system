import { isSmtpConfigured, sendEmail } from "@/lib/email";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendLeadNotificationEmail(
  ownerEmail: string,
  siteTitle: string,
  lead: { name: string; phone: string; message: string; payload?: unknown }
): Promise<boolean> {
  if (!isSmtpConfigured()) {
    console.log("⚠️ SMTP tidak dikonfigurasi, mengabaikan email notifikasi.");
    return false;
  }

  const phoneStr = lead.phone ? lead.phone.replace(/[^0-9]/g, "") : "";
  const waLink = phoneStr ? `https://wa.me/${phoneStr}` : "#";
  const safeSiteTitle = escapeHtml(siteTitle);
  const safeName = escapeHtml(lead.name);
  const safePhone = escapeHtml(lead.phone);
  const safeMessage = escapeHtml(lead.message || "-");

  return sendEmail({
    to: ownerEmail,
    subject: `[Lead Baru] Situs "${siteTitle}" - ${lead.name}`,
    html: `
      <h2>Anda mendapat prospek / pesan baru!</h2>
      <p>Seseorang baru saja mengisi form pada landing page Anda: <b>${safeSiteTitle}</b></p>
      
      <div style="background-color: #f9fafb; padding: 16px; border-radius: 8px; margin: 16px 0;">
        <p><strong>Nama:</strong> ${safeName}</p>
        <p><strong>Nomor HP:</strong> ${safePhone}</p>
        <p><strong>Pesan:</strong> ${safeMessage}</p>
      </div>

      ${phoneStr ? `<a href="${waLink}" style="display:inline-block;background-color:#10b981;color:white;padding:10px 16px;text-decoration:none;border-radius:6px;font-weight:bold;">Balas via WhatsApp</a>` : ""}
      
      <p style="margin-top: 24px; font-size: 12px; color: #6b7280;">
        Pesan ini dikirim secara otomatis oleh sistem Instanpage.
      </p>
    `,
    text: `Lead baru untuk situs "${siteTitle}"\nNama: ${lead.name}\nNomor HP: ${lead.phone}\nPesan: ${lead.message || "-"}`,
  });
}
