"use client";

import React from "react";
import { usePricingCheckout } from "./pricing/usePricingCheckout";
import { PendingDraftBanner } from "./pricing/PendingDraftBanner";
import { PricingCardList } from "./pricing/PricingCardList";
import { AuthModal } from "./pricing/AuthModal";
import { ConfirmationModal } from "./pricing/ConfirmationModal";
import { PaymentSuccessModal } from "./pricing/PaymentSuccessModal";

interface PricingCheckoutFlowProps {
  initialCurrency?: "idr" | "usd";
  showCurrencyToggle?: boolean;
  className?: string;
}

export default function PricingCheckoutFlow({
  initialCurrency = "idr",
  showCurrencyToggle = true,
  className = "",
}: PricingCheckoutFlowProps) {
  const {
    currency,
    setCurrency,
    selectedPlan,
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
    formatPrice,
    handleSelectPlan,
    handleRegisterSubmit,
    handleLoginSubmit,
    handleProceedToPayment,
    handleOpenEditor,
    handleCloseModal,
  } = usePricingCheckout({ initialCurrency });

  return (
    <div className={`w-full ${className}`}>
      {/* ── 1. Pending Wizard Draft Banner ── */}
      <PendingDraftBanner draft={pendingDraft} />

      {/* ── 2. Currency Switcher ── */}
      {showCurrencyToggle && (
        <div className="flex justify-center mb-8">
          <div className="currency-toggle" role="group" aria-label="Pilih mata uang">
            <button
              className={currency === "idr" ? "active" : ""}
              type="button"
              onClick={() => setCurrency("idr")}
              aria-pressed={currency === "idr"}
            >
              IDR (Rp)
            </button>
            <button
              className={currency === "usd" ? "active" : ""}
              type="button"
              onClick={() => setCurrency("usd")}
              aria-pressed={currency === "usd"}
            >
              USD ($)
            </button>
          </div>
        </div>
      )}

      {/* ── 3. Pricing Cards Grid ── */}
      <PricingCardList
        currency={currency}
        onSelectPlan={handleSelectPlan}
        formatPrice={formatPrice}
      />

      {/* ── 4. Modal Step: Register / Login ── */}
      {(modalStep === "REGISTER" || modalStep === "LOGIN") && (
        <AuthModal
          mode={modalStep}
          selectedPlan={selectedPlan}
          pendingDraft={pendingDraft}
          formatPrice={formatPrice}
          regName={regName}
          setRegName={setRegName}
          regEmail={regEmail}
          setRegEmail={setRegEmail}
          regPassword={regPassword}
          setRegPassword={setRegPassword}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          formLoading={formLoading}
          errorMessage={errorMessage}
          setErrorMessage={setErrorMessage}
          onRegisterSubmit={handleRegisterSubmit}
          onLoginSubmit={handleLoginSubmit}
          onSwitchMode={(mode) => setModalStep(mode)}
          onClose={handleCloseModal}
        />
      )}

      {/* ── 5. Modal Step: Confirmation (Dashboard & Lanjutkan Pembayaran) ── */}
      {modalStep === "CONFIRMATION" && selectedPlan && (
        <ConfirmationModal
          selectedPlan={selectedPlan}
          pendingDraft={pendingDraft}
          userEmail={session?.user?.email || regEmail}
          formatPrice={formatPrice}
          paymentLoading={paymentLoading}
          errorMessage={errorMessage}
          onProceedToPayment={handleProceedToPayment}
          onClose={handleCloseModal}
        />
      )}

      {/* ── 6. Modal Step: Post-Payment Success & Edit Site ── */}
      {modalStep === "SUCCESS_EDIT" && (
        <PaymentSuccessModal
          createdSite={createdSite}
          pendingDraft={pendingDraft}
          onOpenEditor={handleOpenEditor}
        />
      )}
    </div>
  );
}
