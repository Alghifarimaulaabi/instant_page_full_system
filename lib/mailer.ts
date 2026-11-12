import { isSmtpConfigured, sendOtpEmail as sendUnifiedOtpEmail } from "@/lib/email";

export async function sendOtpEmail(to: string, code: string): Promise<boolean> {
  if (process.env.NODE_ENV === "test" && !isSmtpConfigured()) {
    console.log(`[TEST/DEV] OTP for ${to}: ${code}`);
    return true;
  }

  return sendUnifiedOtpEmail(to, code);
}
