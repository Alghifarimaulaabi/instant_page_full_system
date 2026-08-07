import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { successResponse, errorResponse } from "@/lib/api-response";
import { isMidtransProduction } from "@/lib/midtrans";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("UNAUTHORIZED", "Anda harus login terlebih dahulu", 401);
    }

    const clientKey = process.env.MIDTRANS_CLIENT_KEY || "";
    const isProduction = isMidtransProduction();
    const snapScriptUrl = isProduction
      ? "https://app.midtrans.com/snap/snap.js"
      : "https://app.sandbox.midtrans.com/snap/snap.js";

    return successResponse({
      clientKey,
      isProduction,
      snapScriptUrl,
    });
  } catch (error: any) {
    console.error("[GET_BILLING_CONFIG_ERROR]", error);
    return errorResponse("SERVER_ERROR", "Gagal mengambil konfigurasi billing", 500);
  }
}
