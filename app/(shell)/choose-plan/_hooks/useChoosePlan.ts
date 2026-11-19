"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import useSWR from "swr";
import type { PlanConfig } from "@/lib/domain/plan-config";

export interface UserSubscriptionItem {
  id: string;
  plan: string;
  status: string;
  currentPeriodEnd: string | null;
  trialStartedAt: string | null;
  trialEndsAt: string | null;
}

interface SubscriptionResponseData {
  plan: PlanConfig | null;
  isTrial: boolean;
  canUseTrial: boolean;
  subscription: UserSubscriptionItem | null;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useChoosePlan() {
  const router = useRouter();
  const { data: session, status: authStatus } = useSession();

  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // SWR for fetching subscription data
  const isAuth = authStatus === "authenticated";
  const { data: swrData, isLoading } = useSWR<{ success: boolean; data: SubscriptionResponseData }>(
    isAuth ? "/api/billing/subscription" : null,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 5000 }
  );

  const subData = swrData?.data;
  const currentPlan = subData?.plan || null;
  const canUseTrial = subData ? (subData.canUseTrial ?? true) : true;
  const currentSubscription = subData?.subscription || null;

  // Load Midtrans Snap SDK script
  const loadSnapScript = async (): Promise<boolean> => {
    if (typeof window === "undefined") return false;
    if (window.snap) return true;

    try {
      const res = await fetch("/api/billing/config");
      const json = await res.json();
      if (!json.success) return false;

      const { clientKey, snapScriptUrl } = json.data;

      return new Promise<boolean>((resolve) => {
        const existingScript = document.getElementById("midtrans-snap-script");
        if (existingScript) {
          resolve(true);
          return;
        }

        const script = document.createElement("script");
        script.id = "midtrans-snap-script";
        script.src = snapScriptUrl;
        script.setAttribute("data-client-key", clientKey);
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    } catch (err) {
      console.error("Gagal memuat script Midtrans Snap:", err);
      return false;
    }
  };

  const savePendingWizardDraftIfAny = async (): Promise<void> => {
    if (typeof window === "undefined") return;
    const savedDraftStr = localStorage.getItem("instanpage-pending-wizard-draft");
    if (!savedDraftStr) return;

    try {
      const payload = JSON.parse(savedDraftStr);
      const siteRes = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const siteJson = await siteRes.json();
      if (siteRes.ok && siteJson.success && siteJson.data?.id) {
        localStorage.removeItem("instanpage-pending-wizard-draft");
      }
    } catch (e) {
      console.warn("Gagal auto-save draft wizard di choose-plan:", e);
    }
  };

  // 1. Pilih Paket Free (Langsung ACTIVE)
  const handleSelectFree = async () => {
    try {
      setActionLoading("free");
      setErrorMessage(null);

      const res = await fetch("/api/billing/select-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "free" }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Gagal mengaktifkan paket Free");
      }

      await savePendingWizardDraftIfAny();
      setSuccessMessage("Paket Free berhasil diaktifkan!");
      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan koneksi";
      setErrorMessage(msg);
      setActionLoading(null);
    }
  };

  // 2. Pilih Pro + Free Trial (Langsung TRIALING)
  const handleSelectTrial = async (planId: string = "pro") => {
    try {
      setActionLoading("trial");
      setErrorMessage(null);

      const res = await fetch("/api/billing/select-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId, isTrial: true }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Gagal mengaktifkan Free Trial");
      }

      await savePendingWizardDraftIfAny();
      setSuccessMessage("Free Trial berhasil diaktifkan! Anda mendapatkan akses penuh.");
      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan saat mengaktifkan trial";
      setErrorMessage(msg);
      setActionLoading(null);
    }
  };

  // 3. Beli Paket Berbayar (Starter / Growth / Pro) -> PENDING -> Midtrans Snap
  const handleBuyPaidPlan = async (planId: "starter" | "growth" | "pro") => {
    try {
      setActionLoading(planId);
      setErrorMessage(null);

      const origin = typeof window !== "undefined" ? window.location.origin : "";
      const res = await fetch("/api/billing/select-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: planId,
          finishUrl: `${origin}/dashboard/billing?status=success`,
        }),
      });

      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error?.message || "Gagal memproses pembayaran paket");
      }

      const { snapToken, snapUrl, orderId } = result.data;
      const scriptLoaded = await loadSnapScript();

      if (scriptLoaded && window.snap && snapToken) {
        window.snap.pay(snapToken, {
          onSuccess: async (payResult: unknown) => {
            try {
              await fetch("/api/billing/sync-status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId, callbackResult: payResult }),
              });
            } catch (e) {
              console.warn("Gagal sync status:", e);
            }
            await savePendingWizardDraftIfAny();
            router.push("/dashboard?welcome=paid");
          },
          onPending: async (payResult: unknown) => {
            try {
              await fetch("/api/billing/sync-status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId, callbackResult: payResult }),
              });
            } catch {
              /* ignore */
            }
            setErrorMessage("Pembayaran pending. Anda dapat melanjutkan pembayaran nanti di dashboard billing.");
            setActionLoading(null);
          },
          onError: async (payResult: unknown) => {
            try {
              await fetch("/api/billing/sync-status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId, callbackResult: payResult }),
              });
            } catch {
              /* ignore */
            }
            setErrorMessage("Pembayaran dibatalkan atau gagal. Akun Anda tetap aman dan pembayaran dapat diulangi.");
            setActionLoading(null);
          },
          onClose: () => {
            setActionLoading(null);
          },
        });
      } else if (snapUrl) {
        window.location.href = snapUrl;
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan saat memproses checkout";
      setErrorMessage(msg);
      setActionLoading(null);
    }
  };

  // 4. Lewati ke Dashboard tanpa paket
  const handleSkipToDashboard = () => {
    router.push("/dashboard");
  };

  return {
    session,
    loading: isLoading,
    actionLoading,
    errorMessage,
    setErrorMessage,
    successMessage,
    setSuccessMessage,
    canUseTrial,
    currentPlan,
    currentSubscription,
    handleSelectFree,
    handleSelectTrial,
    handleBuyPaidPlan,
    handleSkipToDashboard,
  };
}


