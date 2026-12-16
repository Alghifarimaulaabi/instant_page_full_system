export function getBillingQueryErrorMessage(
  urlParams: Pick<URLSearchParams, "get">,
  locale: string
): string | null {
  const status = urlParams.get("status");
  const notice = urlParams.get("notice");

  if (notice === "no_plan") {
    return locale === "en"
      ? "You do not have an active subscription. Please choose a plan to access the dashboard and manage your sites."
      : "Anda belum memiliki paket langganan aktif. Silakan pilih paket langganan untuk mulai menggunakan dashboard dan mengelola situs.";
  }

  if (status === "unfinish") {
    return locale === "en"
      ? "Payment has not been completed. Please proceed with your payment."
      : "Pembayaran belum diselesaikan. Silakan lanjutkan pembayaran Anda.";
  }

  if (status === "error") {
    return locale === "en"
      ? "Payment failed or was cancelled."
      : "Pembayaran gagal atau dibatalkan.";
  }

  return null;
}
