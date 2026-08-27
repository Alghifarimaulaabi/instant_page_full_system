"use client";

import React from "react";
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
  return (
    <div className="pricing-grid">
      {PRICING_PLANS.map((plan, idx) => {
        const isFeatured = plan.featured;
        const planLabel = `Paket ${idx + 1}`;
        return (
          <article
            key={plan.id}
            className={`pricing-card ${isFeatured ? "featured" : ""} reveal`}
          >
            <span className="plan-label">{planLabel}</span>
            {plan.badge && <span className="recommended">{plan.badge}</span>}

            <h3>{plan.name}</h3>

            <div className="price">
              <strong>{formatPrice(plan)}</strong>
              <span>
                {currency === "idr" ? plan.interval : plan.intervalUsd}
              </span>
            </div>

            <p className="plan-description">{plan.description}</p>

            <ul className="plan-benefits">
              {plan.benefits.map((b, bIdx) => (
                <li key={bIdx}>✓ {b}</li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onSelectPlan(plan)}
              className={`btn ${isFeatured ? "btn-primary" : "btn-secondary"}`}
            >
              Pilih {plan.name}
            </button>
          </article>
        );
      })}
    </div>
  );
}
