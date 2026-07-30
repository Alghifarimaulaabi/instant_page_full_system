import { z } from "zod";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
  password: z.string().min(8),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "VALIDATION_ERROR", message: parsed.error.message } },
      { status: 400 }
    );
  }

  const { email, otp, password } = parsed.data;
  const record = await prisma.verificationToken.findUnique({
    where: { identifier_token: { identifier: email, token: otp } },
  });

  if (!record || record.expires < new Date()) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "INVALID_OTP", message: "Kode OTP salah atau sudah kadaluarsa" } },
      { status: 400 }
    );
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.update({ where: { email }, data: { passwordHash } });
  await prisma.verificationToken.delete({ where: { identifier_token: { identifier: email, token: otp } } });

  return NextResponse.json({ success: true, data: { reset: true }, error: null, meta: {} });
}
