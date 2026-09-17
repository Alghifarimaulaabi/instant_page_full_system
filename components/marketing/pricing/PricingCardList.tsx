"use client";

import React from "react";
import { useLocale } from "next-intl";
import { PricingPlan, PRICING_PLANS } from "./types";

interface PricingCardListProps {
  currency: "idr" | "usd";
  onSelectPlan: (plan: PricingPlan) => void;
  formatPrice: (plan: PricingPlan) => string;
}

export function PricingCardList({
  currency,
  onSelectPlan,
  formatPrice,
}: PricingCardListProps) {
  const locale = useLocale();
  const isEn = locale === "en";

  return (
    <>
      {/* Desktop grid */}
      <div className="pricing-grid hidden md:block">
        {PRICING_PLANS.map((plan, idx) => {
          const isFeatured = plan.featured;
          const planLabel = isEn ? `Plan ${idx + 1}` : `Paket ${idx + 1}`;
          const planBadge = plan.badge
            ? isEn
              ? plan.badgeEn ?? plan.badge
              : plan.badge
            : null;
          const planDesc = isEn ? plan.descriptionEn ?? plan.description : plan.description;
          const planBenefits = isEn ? plan.benefitsEn ?? plan.benefits : plan.benefits;
          return (
            <article
              key={plan.id}
              className={`pricing-card ${isFeatured ? "featured" : ""} reveal`}
            >
              <span className="plan-label">{planLabel}</span>
              {planBadge && <span className="recommended">{planBadge}</span>}

              <h3>{plan.name}</h3>

              <div className="price">
                <strong>{formatPrice(plan)}</strong>
                <span>
                  {currency === "idr" ? plan.interval : plan.intervalUsd}
                </span>
              </div>

              <p className="plan-description">{planDesc}</p>

              <ul className="plan-benefits">
                {planBenefits.map((b, bIdx) => (
                  <li key={bIdx}>✓ {b}</li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className={`btn ${isFeatured ? "btn-primary" : "btn-secondary"}`}
              >
                {isEn ? `Choose ${plan.name}` : `Pilih ${plan.name}`}
              </button>
            </article>
          );
        })}
      </div>

      {/* Mobile slider */}
      <div className="pricing-slider md:hidden">
        {PRICING_PLANS.map((plan, idx) => {
          const isFeatured = plan.featured;
          const planLabel = isEn ? `Plan ${idx + 1}` : `Paket ${idx + 1}`;
          const planBadge = plan.badge
            ? isEn
              ? plan.badgeEn ?? plan.badge
              : plan.badge
            : null;
          const planDesc = isEn ? plan.descriptionEn ?? plan.description : plan.description;
          const planBenefits = isEn ? plan.benefitsEn ?? plan.benefits : plan.benefits;
          return (
            <article
              key={plan.id}
              className={`pricing-card ${isFeatured ? "featured" : ""} reveal`}
            >
              <span className="plan-label">{planLabel}</span>
              {planBadge && <span className="recommended">{planBadge}</span>}

              <h3>{plan.name}</h3>

              <div className="price">
                <strong>{formatPrice(plan)}</strong>
                <span>
                  {currency === "idr" ? plan.interval : plan.intervalUsd}
                </span>
              </div>

              <p className="plan-description">{planDesc}</p>

              <ul className="plan-benefits">
                {planBenefits.map((b, bIdx) => (
                  <li key={bIdx}>✓ {b}</li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className={`btn ${isFeatured ? "btn-primary" : "btn-secondary"}`}
              >
                {isEn ? `Choose ${plan.name}` : `Pilih ${plan.name}`}
              </button>
            </article>
          );
        })}
      </div>
    </>
  );
}
