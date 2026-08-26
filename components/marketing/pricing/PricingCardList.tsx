"use client";

import React from "react";
import { Check, ArrowRight } from "lucide-react";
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
    <div className="pricing-grid max-w-6xl mx-auto">
      {PRICING_PLANS.map((plan) => {
        const isFeatured = plan.featured;
        return (
          <article
            key={plan.id}
            className={`pricing-card ${isFeatured ? "featured" : ""} reveal`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="plan-label">{plan.name}</span>
              {plan.badge && <span className="recommended">{plan.badge}</span>}
            </div>

            <h3 className="text-2xl font-black">{plan.name}</h3>

            <div className="price my-3">
              <strong>{formatPrice(plan)}</strong>
              <span className="text-xs">
                {currency === "idr" ? plan.interval : plan.intervalUsd}
              </span>
            </div>

            <p className="plan-description text-xs mb-4 min-h-[36px]">
              {plan.description}
            </p>

            <ul className="plan-benefits space-y-2 mb-6 text-xs">
              {plan.benefits.map((b, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onSelectPlan(plan)}
              className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                isFeatured
                  ? "bg-[#1E9E6A] hover:bg-[#178458] text-white"
                  : "bg-[#071A17] hover:bg-black text-white"
              }`}
            >
              <span>Pilih {plan.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>
        );
      })}
    </div>
  );
}
