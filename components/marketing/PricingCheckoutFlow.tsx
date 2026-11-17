"use client";

import React, { useEffect } from "react";
import { usePricingCheckout } from "./pricing/usePricingCheckout";
import { PendingDraftBanner } from "./pricing/PendingDraftBanner";
import { PricingCardList } from "./pricing/PricingCardList";
import { AuthModal } from "./pricing/AuthModal";
import { ConfirmationModal } from "./pricing/ConfirmationModal";
import { PaymentSuccessModal } from "./pricing/PaymentSuccessModal";

interface PricingCheckoutFlowProps {
  initialCurrency?: "idr" | "usd";
  activeCurrency?: "idr" | "usd";
  onCurrencyChange?: (curr: "idr" | "usd") => void;
  showCurrencyToggle?: boolean;
  headerHeading?: {
    eyebrow: string;
    title: string;
    copy: string;
  };
  className?: string;
}

export default function PricingCheckoutFlow({
  initialCurrency = "idr",
  activeCurrency,
  onCurrencyChange,
  showCurrencyToggle = true,
  headerHeading,
  className = "",
}: PricingCheckoutFlowProps) {
  const {
    currency: internalCurrency,
    setCurrency: setInternalCurrency,
    selectedPlan,
    modalStep,
    setModalStep,
    pendingDraft,
    createdSite,
    isPreparingSite,
    actionLoading,
    authOrigin,
    activeSubInfo,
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
  } = usePricingCheckout({ initialCurrency });

  // Sync activeCurrency if passed from parent
  const currency = activeCurrency !== undefined ? activeCurrency : internalCurrency;
  const setCurrency = (c: "idr" | "usd") => {
    setInternalCurrency(c);
    if (onCurrencyChange) {
      onCurrencyChange(c);
    }
  };

  useEffect(() => {
    if (activeCurrency !== undefined && activeCurrency !== internalCurrency) {
      setInternalCurrency(activeCurrency);
    }
  }, [activeCurrency, internalCurrency, setInternalCurrency]);

  return (
    <div className={`w-full ${className}`}>
      {/* ── 1. Pending Wizard Draft Banner ── */}
      <PendingDraftBanner draft={pendingDraft} />

      {/* ── 2. Pricing Top Header (Homepage style: Heading + Currency Switcher) ── */}
      {headerHeading ? (
        <div className="pricing-top">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="pricingEyebrow">
              {headerHeading.eyebrow}
            </span>
            <h2 data-i18n="pricingTitle">{headerHeading.title}</h2>
            <p data-i18n="pricingCopy">{headerHeading.copy}</p>
          </div>
          {showCurrencyToggle && (
            <div
              className="currency-toggle reveal"
              id="currency-toggle"
              role="group"
              aria-label="Pilih mata uang"
              data-i18n-aria-label="currencyToggle"
            >
              <button
                className={currency === "idr" ? "active" : ""}
                type="button"
                onClick={() => setCurrency("idr")}
                aria-pressed={currency === "idr"}
                data-currency="idr"
              >
                IDR
              </button>
              <button
                className={currency === "usd" ? "active" : ""}
                type="button"
                onClick={() => setCurrency("usd")}
                aria-pressed={currency === "usd"}
                data-currency="usd"
              >
                USD
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Standalone Currency Switcher (if no headerHeading and showCurrencyToggle is true) */
        showCurrencyToggle && (
          <div className="flex justify-center mb-8">
            <div
              className="currency-toggle reveal"
              id="currency-toggle"
              role="group"
              aria-label="Pilih mata uang"
            >
              <button
                className={currency === "idr" ? "active" : ""}
                type="button"
                onClick={() => setCurrency("idr")}
                aria-pressed={currency === "idr"}
                data-currency="idr"
              >
                IDR
              </button>
              <button
                className={currency === "usd" ? "active" : ""}
                type="button"
                onClick={() => setCurrency("usd")}
                aria-pressed={currency === "usd"}
                data-currency="usd"
              >
                USD
              </button>
            </div>
          </div>
        )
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
          googleAvailable={googleAvailable}
          googleLoading={googleLoading}
          errorMessage={errorMessage}
          setErrorMessage={setErrorMessage}
          loginBlockedSeconds={loginBlockedSeconds}
          onRegisterSubmit={handleRegisterSubmit}
          onLoginSubmit={handleLoginSubmit}
          onGoogleSignIn={handleGoogleSignIn}
          onSwitchMode={(mode) => setModalStep(mode)}
          onClose={handleCloseModal}
        />
      )}

      {/* ── 5. Modal Step: Confirmation (Dashboard / Editor & Lanjutkan Pembayaran) ── */}
      {modalStep === "CONFIRMATION" && selectedPlan && (
        <ConfirmationModal
          selectedPlan={selectedPlan}
          pendingDraft={pendingDraft}
          userEmail={session?.user?.email || regEmail}
          authOrigin={authOrigin}
          activeSubInfo={activeSubInfo}
          formatPrice={formatPrice}
          paymentLoading={paymentLoading}
          actionLoading={actionLoading}
          errorMessage={errorMessage}
          onProceedToPayment={handleProceedToPayment}
          onContinueToEditor={handleContinueToEditor}
          onContinueToDashboard={handleContinueToDashboard}
          onClose={handleCloseModal}
        />
      )}

      {/* ── 6. Modal Step: Post-Payment Success & Edit Site ── */}
      {modalStep === "SUCCESS_EDIT" && (
        <PaymentSuccessModal
          createdSite={createdSite}
          pendingDraft={pendingDraft}
          isPreparing={isPreparingSite}
          actionLoading={actionLoading}
          errorMessage={errorMessage}
          onOpenEditor={handleOpenEditor}
          onOpenDashboard={handleOpenDashboard}
        />
      )}
    </div>
  );
}
