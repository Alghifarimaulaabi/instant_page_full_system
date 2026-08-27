"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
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

  const [pendingDraft, setPendingDraft] = useState<PendingWizardDraft | null>(null);
  const [createdSite, setCreatedSite] = useState<CreatedSiteData | null>(null);

  // Form Fields
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Loading & Error States
  const [formLoading, setFormLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Read pending wizard draft from localStorage & check redirect from Midtrans
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("instanpage-pending-wizard-draft");
        if (saved) {
          setPendingDraft(JSON.parse(saved));
        }
      } catch (e) {
        console.error("Error reading wizard draft from localStorage", e);
      }

      // Check if redirected back from Midtrans with payment status
      const urlParams = new URLSearchParams(window.location.search);
      const orderId = urlParams.get("order_id") || urlParams.get("orderId");
      const status = urlParams.get("status") || urlParams.get("transaction_status");
      const statusCode = urlParams.get("status_code");

      if (
        (orderId || status === "success" || statusCode === "200") &&
        (status === "success" || status === "finish" || status === "settlement" || statusCode === "200" || !status)
      ) {
        handlePaymentSuccess(orderId || "latest", { order_id: orderId, transaction_status: status, status_code: statusCode });
        window.history.replaceState({}, "", window.location.pathname);
      }
    }
  }, []);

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

  // Select Plan Handler
  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setErrorMessage(null);

    if (authStatus === "authenticated") {
      setModalStep("CONFIRMATION");
    } else {
      setModalStep("REGISTER");
    }
  };

  // Registration Form Submission
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regEmail || !regPassword) {
      setErrorMessage("Email dan password wajib diisi");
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
          email: regEmail.trim(),
          password: regPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error?.message || "Pendaftaran gagal.");
      }

      const signInRes = await signIn("credentials", {
        redirect: false,
        email: regEmail.trim(),
        password: regPassword,
      });

      if (signInRes?.error) {
        throw new Error("Gagal login otomatis setelah mendaftar.");
      }

      setModalStep("CONFIRMATION");
    } catch (err: any) {
      setErrorMessage(err.message || "Terjadi kesalahan saat pendaftaran");
    } finally {
      setFormLoading(false);
    }
  };

  // Login Form Submission
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regEmail || !regPassword) {
      setErrorMessage("Email dan password wajib diisi");
      return;
    }

    setFormLoading(true);
    setErrorMessage(null);

    try {
      const signInRes = await signIn("credentials", {
        redirect: false,
        email: regEmail.trim(),
        password: regPassword,
      });

      if (signInRes?.error) {
        throw new Error("Email atau password tidak sesuai");
      }

      setModalStep("CONFIRMATION");
    } catch (err: any) {
      setErrorMessage(err.message || "Gagal masuk ke akun");
    } finally {
      setFormLoading(false);
    }
  };

  // Payment Success Handler - Direct redirect to editor client
  const handlePaymentSuccess = async (orderId: string, callbackResult: any) => {
    try {
      setPaymentLoading(true);
      if (orderId && orderId !== "latest") {
        await fetch("/api/billing/sync-status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId, callbackResult }),
        });
      }

      let targetSiteId: string | null = null;
      const savedDraftStr = typeof window !== "undefined" ? localStorage.getItem("instanpage-pending-wizard-draft") : null;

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
            targetSiteId = siteJson.data.id;
            if (typeof window !== "undefined") {
              localStorage.removeItem("instanpage-pending-wizard-draft");
            }
          }
        } catch (e) {
          console.error("Gagal auto-create site dari draft:", e);
        }
      }

      // If site creation from draft didn't produce an ID, fetch user's most recent site
      if (!targetSiteId) {
        try {
          const sitesRes = await fetch("/api/sites");
          const sitesJson = await sitesRes.json();
          if (sitesRes.ok && sitesJson.success && Array.isArray(sitesJson.data) && sitesJson.data.length > 0) {
            targetSiteId = sitesJson.data[0].id;
          }
        } catch (e) {
          console.error("Gagal mengambil situs pengguna:", e);
        }
      }

      // If user still has no site, automatically create a new landing page site from default template
      if (!targetSiteId) {
        try {
          const defaultPayload = {
            title: "Landing Page Saya",
            businessTypeId: "klinik-hewan",
            layoutId: "petcare",
            themeId: "warm-terracotta",
            themeOverrides: {
              primary: "#CD8560",
              secondary: "#2C1A0E",
              background: "#FAF8F5",
              layoutAlignment: "left",
              templateVersion: "v1",
            },
          };
          const createRes = await fetch("/api/sites", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(defaultPayload),
          });
          const createJson = await createRes.json();
          if (createRes.ok && createJson.success && createJson.data?.id) {
            targetSiteId = createJson.data.id;
          }
        } catch (e) {
          console.error("Gagal auto-create default site:", e);
        }
      }

      if (targetSiteId) {
        window.location.href = `/editor/${targetSiteId}`;
        return;
      }

      setPaymentLoading(false);
      window.location.href = "/dashboard";
    } catch (err: any) {
      console.error("Error on payment success processing:", err);
      setPaymentLoading(false);
      window.location.href = "/dashboard";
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
          onSuccess: async (payResult: any) => {
            await handlePaymentSuccess(orderId, payResult);
          },
          onPending: async (payResult: any) => {
            await fetch("/api/billing/sync-status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderId, callbackResult: payResult }),
            });
            setErrorMessage("Pembayaran pending. Silakan selesaikan pembayaran Anda di dashboard billing.");
            setPaymentLoading(false);
          },
          onError: async (payResult: any) => {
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
    } catch (err: any) {
      setErrorMessage(err.message || "Terjadi kesalahan saat memproses checkout");
      setPaymentLoading(false);
    }
  };

  // Open Editor Handler
  const handleOpenEditor = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("instanpage-pending-wizard-draft");
    }
    if (createdSite?.id) {
      router.push(`/editor/${createdSite.id}`);
    } else {
      router.push("/dashboard");
    }
  };

  // Close Modal Handler
  const handleCloseModal = () => {
    if (paymentLoading) return;
    setModalStep(null);
    setErrorMessage(null);
  };

  return {
    currency,
    setCurrency,
    selectedPlan,
    setSelectedPlan,
    modalStep,
    setModalStep,
    pendingDraft,
    createdSite,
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
