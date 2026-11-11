"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn, getSession } from "next-auth/react";
import { useSyncedLocalStorage } from "@/lib/use-local-storage-value";
import {
  PricingPlan,
  ModalStep,
  PendingWizardDraft,
  CreatedSiteData,
} from "./types";

interface UsePricingCheckoutProps {
  initialCurrency?: "idr" | "usd";
}

export function usePricingCheckout({
  initialCurrency = "idr",
}: UsePricingCheckoutProps = {}) {
  const router = useRouter();
  const { data: session, status: authStatus } = useSession();

  const [currency, setCurrency] = useState<"idr" | "usd">(initialCurrency);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [modalStep, setModalStep] = useState<ModalStep>(null);

  const [pendingDraftRaw, setPendingDraftRaw] = useSyncedLocalStorage(
    "instanpage-pending-wizard-draft",
    ""
  );
  const pendingDraft = useMemo<PendingWizardDraft | null>(() => {
    if (!pendingDraftRaw) return null;
    try {
      return JSON.parse(pendingDraftRaw) as PendingWizardDraft;
    } catch {
      return null;
    }
  }, [pendingDraftRaw]);
  const [createdSite, setCreatedSite] = useState<CreatedSiteData | null>(null);
  const [targetSiteId, setTargetSiteId] = useState<string | null>(null);
  const targetSiteIdRef = useRef<string | null>(null);

  const [countdown, setCountdown] = useState<number>(4);
  const [isPreparingSite, setIsPreparingSite] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Form Fields
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Loading & Error States
  const [formLoading, setFormLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // Format currency helper
  const formatPrice = (plan: PricingPlan) => {
    if (currency === "idr") {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(plan.priceIdr);
    }
    return `$${plan.priceUsd}`;
  };

  // Open Editor Handler (Immediate user click)
  const handleOpenEditor = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPendingDraftRaw(null);
    const destinationId = targetSiteIdRef.current || targetSiteId || createdSite?.id;
    if (destinationId) {
      router.push(`/editor/${destinationId}`);
    } else {
      router.push("/dashboard");
    }
  }, [router, targetSiteId, createdSite, setPendingDraftRaw]);

  // Payment Success Handler - Show success alert & auto redirect countdown
  const handlePaymentSuccess = useCallback(
    async (orderId: string, callbackResult?: unknown) => {
      try {
        setPaymentLoading(false);
        setModalStep("SUCCESS_EDIT");
        setIsPreparingSite(true);
        setCountdown(4);

        if (orderId && orderId !== "latest") {
          try {
            await fetch("/api/billing/sync-status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderId, callbackResult }),
            });
          } catch (e) {
            console.warn("Gagal sync status pembayaran:", e);
          }
        }

        let resolvedSiteData: CreatedSiteData | null = null;
        const savedDraftStr =
          typeof window !== "undefined"
            ? localStorage.getItem("instanpage-pending-wizard-draft")
            : null;

        if (savedDraftStr) {
          try {
            const draftPayload = JSON.parse(savedDraftStr);
            const siteRes = await fetch("/api/sites", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(draftPayload),
            });
            const siteJson = await siteRes.json();
            if (siteRes.ok && siteJson.success && siteJson.data?.id) {
              resolvedSiteData = siteJson.data;
              setPendingDraftRaw(null);
            }
          } catch (e) {
            console.error("Gagal auto-create site dari draft:", e);
          }
        }

        // Jika tidak ada draft dari wizard flow, jangan buat situs default otomatis. Langsung arahkan ke dashboard!
        if (!resolvedSiteData) {
          setIsPreparingSite(false);
          setPaymentLoading(false);
          router.push("/dashboard");
          return;
        }

        setCreatedSite(resolvedSiteData);
        setTargetSiteId(resolvedSiteData.id);
        targetSiteIdRef.current = resolvedSiteData.id;

        setIsPreparingSite(false);

        // Start countdown timer
        let currentCount = 4;
        setCountdown(currentCount);

        if (timerRef.current) {
          clearInterval(timerRef.current);
        }

        timerRef.current = setInterval(() => {
          currentCount -= 1;
          setCountdown(currentCount);

          if (currentCount <= 0) {
            if (timerRef.current) {
              clearInterval(timerRef.current);
              timerRef.current = null;
            }
            const destinationId = targetSiteIdRef.current || resolvedSiteData?.id;
            if (destinationId) {
              router.push(`/editor/${destinationId}`);
            } else {
              router.push("/dashboard");
            }
          }
        }, 1000);
      } catch (err: unknown) {
        console.error("Error on payment success processing:", err);
        setIsPreparingSite(false);
        setPaymentLoading(false);
        router.push("/dashboard");
      }
    },
    [router, setPendingDraftRaw]
  );

  // Check redirect from Midtrans on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    // Check if redirected back from Midtrans with payment status
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get("order_id") || urlParams.get("orderId");
    const status = urlParams.get("status") || urlParams.get("transaction_status");
    const statusCode = urlParams.get("status_code");

    if (
      (orderId || status === "success" || statusCode === "200") &&
      (status === "success" ||
        status === "finish" ||
        status === "settlement" ||
        statusCode === "200" ||
        !status)
    ) {
      window.history.replaceState({}, "", window.location.pathname);
      const timer = window.setTimeout(() => {
        void handlePaymentSuccess(orderId || "latest", {
          order_id: orderId,
          transaction_status: status,
          status_code: statusCode,
        });
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, [handlePaymentSuccess]);

  // Midtrans Snap Script Loader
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

  // Never allow REGISTER or LOGIN step when session is authenticated
  const effectiveModalStep: ModalStep =
    authStatus === "authenticated" &&
    (modalStep === "REGISTER" || modalStep === "LOGIN")
      ? "CONFIRMATION"
      : modalStep;

  const updateModalStep = useCallback(
    (nextStep: ModalStep) => {
      if (
        authStatus === "authenticated" &&
        (nextStep === "REGISTER" || nextStep === "LOGIN")
      ) {
        setModalStep("CONFIRMATION");
        return;
      }
      setModalStep(nextStep);
    },
    [authStatus]
  );

  // Select Plan Handler
  const handleSelectPlan = async (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setErrorMessage(null);

    if (authStatus === "authenticated") {
      setModalStep("CONFIRMATION");
      return;
    }

    if (authStatus === "loading") {
      const freshSession = await getSession();
      if (freshSession?.user) {
        setModalStep("CONFIRMATION");
        return;
      }
    }

    setModalStep("REGISTER");
  };

  // Registration Form Submission
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authStatus === "authenticated") {
      setModalStep("CONFIRMATION");
      return;
    }
    if (!regName.trim() || !regEmail.trim() || !regPassword) {
      setErrorMessage("Nama lengkap, email, dan password wajib diisi");
      return;
    }

    setFormLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName.trim(),
          email: regEmail.trim().toLowerCase(),
          password: regPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error?.message || "Pendaftaran gagal.");
      }

      const signInRes = await signIn("credentials", {
        redirect: false,
        email: regEmail.trim().toLowerCase(),
        password: regPassword,
      });

      if (signInRes?.error) {
        throw new Error("Gagal login otomatis setelah mendaftar.");
      }

      setModalStep("CONFIRMATION");
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : "Terjadi kesalahan saat pendaftaran"
      );
    } finally {
      setFormLoading(false);
    }
  };

  // Login Form Submission
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authStatus === "authenticated") {
      setModalStep("CONFIRMATION");
      return;
    }
    if (!regEmail.trim() || !regPassword) {
      setErrorMessage("Email dan password wajib diisi");
      return;
    }

    setFormLoading(true);
    setErrorMessage(null);

    try {
      const signInRes = await signIn("credentials", {
        redirect: false,
        email: regEmail.trim().toLowerCase(),
        password: regPassword,
      });

      if (signInRes?.error) {
        throw new Error("Email atau password tidak sesuai");
      }

      setModalStep("CONFIRMATION");
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : "Gagal masuk ke akun"
      );
    } finally {
      setFormLoading(false);
    }
  };

  // Proceed to Payment (Midtrans Snap)
  const handleProceedToPayment = async () => {
    if (!selectedPlan) return;

    setPaymentLoading(true);
    setErrorMessage(null);

    try {
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: selectedPlan.id,
          finishUrl: `${origin}/harga?status=success`,
        }),
      });

      const result = await res.json();
      if (!result.success) {
        throw new Error(result.error?.message || "Gagal membuat sesi pembayaran Midtrans");
      }

      const { snapToken, snapUrl, orderId } = result.data;
      const scriptLoaded = await loadSnapScript();

      if (scriptLoaded && window.snap && snapToken) {
        window.snap.pay(snapToken, {
          onSuccess: async (payResult: unknown) => {
            await handlePaymentSuccess(orderId, payResult);
          },
          onPending: async (payResult: unknown) => {
            await fetch("/api/billing/sync-status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderId, callbackResult: payResult }),
            });
            setErrorMessage(
              "Pembayaran pending. Silakan selesaikan pembayaran Anda di dashboard billing."
            );
            setPaymentLoading(false);
          },
          onError: async (payResult: unknown) => {
            await fetch("/api/billing/sync-status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderId, callbackResult: payResult }),
            });
            setErrorMessage("Pembayaran gagal atau dibatalkan.");
            setPaymentLoading(false);
          },
          onClose: () => {
            setPaymentLoading(false);
          },
        });
      } else if (snapUrl) {
        window.location.href = snapUrl;
      }
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : "Terjadi kesalahan saat memproses checkout"
      );
      setPaymentLoading(false);
    }
  };

  // Close Modal Handler
  const handleCloseModal = () => {
    if (paymentLoading || isPreparingSite) return;
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setModalStep(null);
    setErrorMessage(null);
  };

  return {
    currency,
    setCurrency,
    selectedPlan,
    setSelectedPlan,
    modalStep: effectiveModalStep,
    setModalStep: updateModalStep,
    pendingDraft,
    createdSite,
    targetSiteId,
    countdown,
    isPreparingSite,
    regName,
    setRegName,
    regEmail,
    setRegEmail,
    regPassword,
    setRegPassword,
    showPassword,
    setShowPassword,
    formLoading,
    paymentLoading,
    errorMessage,
    setErrorMessage,
    session,
    authStatus,
    formatPrice,
    handleSelectPlan,
    handleRegisterSubmit,
    handleLoginSubmit,
    handleProceedToPayment,
    handleOpenEditor,
    handleCloseModal,
  };
}
