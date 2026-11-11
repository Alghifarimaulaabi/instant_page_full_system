import { z } from "zod";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendOtpEmail } from "@/lib/mailer";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "VALIDATION_ERROR", message: parsed.error.message } },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase().trim();
  const user =
    (await prisma.user.findUnique({ where: { email } })) ||
    (await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
    }));

  // Selalu return sukses walau email tidak ditemukan (anti user-enumeration)
  if (user) {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    await prisma.verificationToken.deleteMany({ where: { identifier: email } });
    await prisma.verificationToken.create({
      data: { identifier: email, token: code, expires: new Date(Date.now() + 10 * 60 * 1000) },
    });
    await sendOtpEmail(email, code);
  }

  return NextResponse.json({ success: true, data: { sent: true }, error: null, meta: {} });
}
