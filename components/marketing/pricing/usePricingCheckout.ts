"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn, getSession } from "next-auth/react";
import { useSyncedLocalStorage } from "@/lib/use-local-storage-value";
import { parseLoginRateLimitCode } from "@/lib/auth/login-rate-limit-shared";
import {
  PricingPlan,
  PRICING_PLANS,
  ModalStep,
  PendingWizardDraft,
  CreatedSiteData,
} from "./types";
import type { ActiveSubscriptionSummary } from "./ConfirmationModal";

interface UsePricingCheckoutProps {
  initialCurrency?: "idr" | "usd";
}

const PENDING_DRAFT_KEY = "instanpage-pending-wizard-draft";
const PENDING_CHECKOUT_PLAN_KEY = "instanpage-pending-checkout-plan";

export function usePricingCheckout({
  initialCurrency = "idr",
}: UsePricingCheckoutProps = {}) {
  const router = useRouter();
  const { data: session, status: authStatus } = useSession();

  const [currency, setCurrency] = useState<"idr" | "usd">(initialCurrency);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [modalStep, setModalStep] = useState<ModalStep>(null);
  const [authOrigin, setAuthOrigin] = useState<"register" | "login" | null>(null);

  const [pendingDraftRaw, setPendingDraftRaw] = useSyncedLocalStorage(
    PENDING_DRAFT_KEY,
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
  const createdSiteRef = useRef<CreatedSiteData | null>(null);
  const createPromiseRef = useRef<Promise<CreatedSiteData | null> | null>(null);
  const [targetSiteId, setTargetSiteId] = useState<string | null>(null);
  const targetSiteIdRef = useRef<string | null>(null);

  const [isPreparingSite, setIsPreparingSite] = useState<boolean>(false);
  const [actionLoading, setActionLoading] = useState<"editor" | "dashboard" | null>(null);

  // Active subscription info (to allow existing users with active quota to jump straight to Editor/Dashboard)
  const [activeSubInfo, setActiveSubInfo] = useState<ActiveSubscriptionSummary>({
    hasActivePlan: false,
    planName: null,
    canCreateSite: false,
  });

  // Form Fields
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Loading & Error States
  const [formLoading, setFormLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleAvailable, setGoogleAvailable] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loginBlockedSeconds, setLoginBlockedSeconds] = useState(0);

  const oauthRestoredRef = useRef(false);

  useEffect(() => {
    if (loginBlockedSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setLoginBlockedSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [loginBlockedSeconds]);

  // Check Google OAuth availability (same as /login page)
  useEffect(() => {
    fetch("/api/auth/oauth-status")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setGoogleAvailable(Boolean(data.data?.google));
      })
      .catch(() => setGoogleAvailable(false));
  }, []);

  // Fetch user's current active subscription & site quota
  const fetchSubscriptionStatus = useCallback(async (): Promise<ActiveSubscriptionSummary> => {
    try {
      const res = await fetch("/api/billing/subscription", { cache: "no-store" });
      if (!res.ok) {
        const empty: ActiveSubscriptionSummary = {
          hasActivePlan: false,
          planName: null,
          canCreateSite: false,
        };
        setActiveSubInfo(empty);
        return empty;
      }
      const json = await res.json();
      const plan = json?.data?.plan ?? null;
      const canCreate = Boolean(plan && json?.data?.siteQuota?.allowed);
      const summary: ActiveSubscriptionSummary = {
        hasActivePlan: Boolean(plan),
        planName: plan?.name ?? null,
        canCreateSite: canCreate,
      };
      setActiveSubInfo(summary);
      return summary;
    } catch {
      const empty: ActiveSubscriptionSummary = {
        hasActivePlan: false,
        planName: null,
        canCreateSite: false,
      };
      setActiveSubInfo(empty);
      return empty;
    }
  }, []);

  useEffect(() => {
    if (authStatus !== "authenticated") return;
    let cancelled = false;
    fetch("/api/billing/subscription", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (cancelled || !json) return;
        const plan = json?.data?.plan ?? null;
        const canCreate = Boolean(plan && json?.data?.siteQuota?.allowed);
        setActiveSubInfo({
          hasActivePlan: Boolean(plan),
          planName: plan?.name ?? null,
          canCreateSite: canCreate,
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [authStatus]);

  const effectiveActiveSubInfo: ActiveSubscriptionSummary =
    authStatus === "authenticated"
      ? activeSubInfo
      : { hasActivePlan: false, planName: null, canCreateSite: false };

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

  // Idempotent site creator from pending wizard draft
  const createSiteFromPendingDraft = useCallback(async (): Promise<CreatedSiteData | null> => {
    if (createdSiteRef.current?.id) {
      return createdSiteRef.current;
    }
    if (createPromiseRef.current) {
      return createPromiseRef.current;
    }

    const savedDraftStr =
      typeof window !== "undefined"
        ? localStorage.getItem(PENDING_DRAFT_KEY)
        : null;

    if (!savedDraftStr) {
      return null;
    }

    const run = async (): Promise<CreatedSiteData | null> => {
      try {
        const draftPayload = JSON.parse(savedDraftStr) as PendingWizardDraft;
        const siteRes = await fetch("/api/sites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(draftPayload),
        });
        const siteJson = await siteRes.json();
        if (!siteRes.ok || !siteJson.success || !siteJson.data?.id) {
          throw new Error(
            siteJson?.error?.message || "Gagal membuat landing page dari template pilihan."
          );
        }

        const created = siteJson.data as CreatedSiteData;
        createdSiteRef.current = created;
        setCreatedSite(created);
        setTargetSiteId(created.id);
        targetSiteIdRef.current = created.id;
        setPendingDraftRaw(null);
        return created;
      } catch (e: unknown) {
        const msg =
          e instanceof Error
            ? e.message
            : "Gagal membuat landing page dari template pilihan.";
        console.error("Gagal auto-create site dari draft:", e);
        setErrorMessage(msg);
        return null;
      } finally {
        createPromiseRef.current = null;
      }
    };

    createPromiseRef.current = run();
    return createPromiseRef.current;
  }, [setPendingDraftRaw]);

  // Payment Success Handler - Create site from draft and show Editor / Dashboard choice
  const handlePaymentSuccess = useCallback(
    async (orderId: string, callbackResult?: unknown) => {
      try {
        setPaymentLoading(false);
        setErrorMessage(null);
        setModalStep("SUCCESS_EDIT");
        setIsPreparingSite(true);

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

        const savedDraftStr =
          typeof window !== "undefined"
            ? localStorage.getItem(PENDING_DRAFT_KEY)
            : null;

        if (!savedDraftStr && !createdSiteRef.current) {
          setIsPreparingSite(false);
          router.push("/dashboard");
          return;
        }

        await createSiteFromPendingDraft();
        setIsPreparingSite(false);
      } catch (err: unknown) {
        console.error("Error on payment success processing:", err);
        setIsPreparingSite(false);
        setPaymentLoading(false);
        setErrorMessage(
          err instanceof Error ? err.message : "Terjadi kesalahan saat menyiapkan situs Anda."
        );
      }
    },
    [createSiteFromPendingDraft, router]
  );

  // Open Editor Handler (from PaymentSuccessModal)
  const handleOpenEditor = useCallback(async () => {
    setErrorMessage(null);
    setActionLoading("editor");
    const existingId =
      createdSiteRef.current?.id || targetSiteIdRef.current || targetSiteId || createdSite?.id;

    if (existingId) {
      setPendingDraftRaw(null);
      router.push(`/editor/${existingId}`);
      return;
    }

    const created = await createSiteFromPendingDraft();
    if (created?.id) {
      router.push(`/editor/${created.id}`);
    } else {
      setActionLoading(null);
    }
  }, [createdSite, targetSiteId, createSiteFromPendingDraft, router, setPendingDraftRaw]);

  // Open Dashboard Handler (from PaymentSuccessModal) — ensures site is saved in DB first
  const handleOpenDashboard = useCallback(async () => {
    setErrorMessage(null);
    setActionLoading("dashboard");
    const hasPending =
      typeof window !== "undefined" && Boolean(localStorage.getItem(PENDING_DRAFT_KEY));

    if (!createdSiteRef.current && hasPending) {
      const created = await createSiteFromPendingDraft();
      if (!created) {
        setActionLoading(null);
        return;
      }
    }

    setPendingDraftRaw(null);
    setModalStep(null);
    router.push("/dashboard");
  }, [createSiteFromPendingDraft, router, setPendingDraftRaw]);

  // Check redirect from Midtrans on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get("order_id") || urlParams.get("orderId");
    const txStatus = urlParams.get("transaction_status") || urlParams.get("status");
    const statusCode = urlParams.get("status_code");

    if (
      (orderId || txStatus === "success" || statusCode === "200") &&
      (txStatus === "success" ||
        txStatus === "finish" ||
        txStatus === "settlement" ||
        txStatus === "capture" ||
        statusCode === "200" ||
        !txStatus)
    ) {
      window.history.replaceState({}, "", window.location.pathname);
      const timer = window.setTimeout(() => {
        void handlePaymentSuccess(orderId || "latest", {
          order_id: orderId,
          transaction_status: txStatus,
          status_code: statusCode,
        });
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, [handlePaymentSuccess]);

  // Restore checkout flow after returning from Google OAuth inside AuthModal
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (authStatus !== "authenticated") return;
    if (oauthRestoredRef.current) return;

    const urlParams = new URLSearchParams(window.location.search);
    const isCheckoutReturn = urlParams.get("checkout") === "1";
    const planFromUrl = urlParams.get("plan");
    const storedPlanId = localStorage.getItem(PENDING_CHECKOUT_PLAN_KEY);

    if (!isCheckoutReturn && !storedPlanId) return;

    // Do not hijack if this is a Midtrans finish redirect
    if (urlParams.get("order_id") || urlParams.get("transaction_status")) {
      localStorage.removeItem(PENDING_CHECKOUT_PLAN_KEY);
      return;
    }

    oauthRestoredRef.current = true;
    const targetPlanId = planFromUrl || storedPlanId;
    localStorage.removeItem(PENDING_CHECKOUT_PLAN_KEY);

    if (isCheckoutReturn) {
      urlParams.delete("checkout");
      urlParams.delete("plan");
      const remainingSearch = urlParams.toString();
      const nextUrl = `${window.location.pathname}${
        remainingSearch ? `?${remainingSearch}` : ""
      }${window.location.hash || ""}`;
      window.history.replaceState({}, "", nextUrl);
    }

    const matchedPlan =
      PRICING_PLANS.find((p) => p.id === targetPlanId) || PRICING_PLANS[0];

    const timer = window.setTimeout(() => {
      setSelectedPlan(matchedPlan);
      setAuthOrigin("login");
      setErrorMessage(null);
      void fetchSubscriptionStatus().then(() => {
        setModalStep("CONFIRMATION");
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [authStatus, fetchSubscriptionStatus]);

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

  useEffect(() => {
    if (effectiveModalStep !== "LOGIN") return;
    let cancelled = false;
    fetch("/api/auth/login-status", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data?.success && data.data?.blocked && data.data?.retryAfterSeconds > 0) {
          setLoginBlockedSeconds(data.data.retryAfterSeconds);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [effectiveModalStep]);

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
      setAuthOrigin("login");
      await fetchSubscriptionStatus();
      setModalStep("CONFIRMATION");
      return;
    }

    if (authStatus === "loading") {
      const freshSession = await getSession();
      if (freshSession?.user) {
        setAuthOrigin("login");
        await fetchSubscriptionStatus();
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
      await fetchSubscriptionStatus();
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
        const rateLimitSec = parseLoginRateLimitCode(signInRes.code);
        if (rateLimitSec !== null) {
          setLoginBlockedSeconds(rateLimitSec);
          setModalStep("LOGIN");
          return;
        }
        throw new Error("Gagal login otomatis setelah mendaftar.");
      }

      setAuthOrigin("register");
      await fetchSubscriptionStatus();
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
    if (loginBlockedSeconds > 0) {
      return;
    }
    if (authStatus === "authenticated") {
      await fetchSubscriptionStatus();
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
        const rateLimitSec = parseLoginRateLimitCode(signInRes.code);
        if (rateLimitSec !== null) {
          setLoginBlockedSeconds(rateLimitSec);
          setErrorMessage(null);
          return;
        }
        throw new Error("Email atau password tidak sesuai");
      }

      setLoginBlockedSeconds(0);
      setAuthOrigin("login");
      await fetchSubscriptionStatus();
      setModalStep("CONFIRMATION");
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : "Gagal masuk ke akun"
      );
    } finally {
      setFormLoading(false);
    }
  };

  // Google Sign-In inside AuthModal (same pattern as /login page, preserving chosen plan & wizard draft)
  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setErrorMessage(null);
    try {
      let callbackUrl = "/harga";
      if (typeof window !== "undefined") {
        if (selectedPlan?.id) {
          localStorage.setItem(PENDING_CHECKOUT_PLAN_KEY, selectedPlan.id);
        }
        const params = new URLSearchParams(window.location.search);
        if (selectedPlan?.id) {
          params.set("plan", selectedPlan.id);
        }
        params.set("checkout", "1");
        const queryStr = params.toString();
        callbackUrl = `${window.location.pathname}${queryStr ? `?${queryStr}` : ""}${
          window.location.hash || ""
        }`;
      }
      await signIn("google", { callbackUrl });
    } catch (err) {
      console.error(err);
      setErrorMessage("Gagal menghubungkan ke akun Google. Silakan coba lagi.");
      setGoogleLoading(false);
    }
  };

  // Direct Continue to Editor (for authenticated user who already has active plan & quota)
  const handleContinueToEditor = async () => {
    setErrorMessage(null);
    setActionLoading("editor");

    if (createdSiteRef.current?.id) {
      setPendingDraftRaw(null);
      router.push(`/editor/${createdSiteRef.current.id}`);
      return;
    }

    const created = await createSiteFromPendingDraft();
    if (created?.id) {
      router.push(`/editor/${created.id}`);
    } else {
      setActionLoading(null);
    }
  };

  // Continue to Dashboard from ConfirmationModal (saves LP first if user has active quota)
  const handleContinueToDashboard = async () => {
    setErrorMessage(null);
    setActionLoading("dashboard");

    if (effectiveActiveSubInfo.canCreateSite && pendingDraft) {
      const created = await createSiteFromPendingDraft();
      if (!created) {
        setActionLoading(null);
        return;
      }
    }

    setModalStep(null);
    router.push("/dashboard");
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
    if (paymentLoading || isPreparingSite || actionLoading !== null) return;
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
    isPreparingSite,
    actionLoading,
    authOrigin,
    activeSubInfo: effectiveActiveSubInfo,
    regName,
    setRegName,
    regEmail,
    setRegEmail,
    regPassword,
    setRegPassword,
    showPassword,
    setShowPassword,
    formLoading,
    googleLoading,
    googleAvailable,
    paymentLoading,
    errorMessage,
    setErrorMessage,
    loginBlockedSeconds,
    session,
    authStatus,
    formatPrice,
    handleSelectPlan,
    handleRegisterSubmit,
    handleLoginSubmit,
    handleGoogleSignIn,
    handleProceedToPayment,
    handleContinueToEditor,
    handleContinueToDashboard,
    handleOpenEditor,
    handleOpenDashboard,
    handleCloseModal,
  };
}
