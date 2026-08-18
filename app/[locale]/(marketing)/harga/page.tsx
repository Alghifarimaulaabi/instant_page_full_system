"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { CtaButton } from "@/components/marketing/CtaButton";

export default function PricingPage() {
  const t = useTranslations("PricingPage");
  const [currency, setCurrency] = useState<"idr" | "usd">("idr");

  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="pricing-page-hero">
        <div className="container pricing-page-hero-inner reveal">
          <span className="eyebrow" data-i18n="heroEyebrow">{t("heroEyebrow")}</span>
          <h1 data-i18n="heroTitle">{t("heroTitle")}</h1>
          <p data-i18n="heroCopy">{t("heroCopy")}</p>
          <div
            className="currency-toggle pricing-page-currency"
            id="currency-toggle"
            role="group"
            aria-label={t("currencyAria")}
          >
            <button
              className={currency === "idr" ? "active" : ""}
              type="button"
              onClick={() => setCurrency("idr")}
              aria-pressed={currency === "idr"}
            >
              IDR
            </button>
            <button
              className={currency === "usd" ? "active" : ""}
              type="button"
              onClick={() => setCurrency("usd")}
              aria-pressed={currency === "usd"}
            >
              USD
            </button>
          </div>
        </div>
      </section>

      {/* ── PLANS ── */}
      <section className="pricing-page-plans">
        <div className="container pricing-grid">
          <article className="pricing-card reveal">
            <span className="plan-label" data-i18n="plan1">{t("plan1")}</span>
            <h2>Starter</h2>
            <div className="price">
              <strong>{currency === "idr" ? "Rp 99rb" : "$6"}</strong>
              <span data-i18n="per3Months">{t("per3Months")}</span>
            </div>
            <p className="plan-description" data-i18n="starterDescription">{t("starterDescription")}</p>
            <ul className="plan-benefits">
              <li data-i18n="starterBenefit1">✓ {t("starterBenefit1")}</li>
              <li data-i18n="starterBenefit2">✓ {t("starterBenefit2")}</li>
              <li data-i18n="starterBenefit3">✓ {t("starterBenefit3")}</li>
              <li>✓ {t("starterBenefit4")}</li>
            </ul>
            <CtaButton label={t("selectStarter")} variant="secondary" />
          </article>

          <article className="pricing-card featured reveal">
            <span className="plan-label" data-i18n="plan2">{t("plan2")}</span>
            <span className="recommended" data-i18n="recommended">{t("recommended")}</span>
            <h2>Growth</h2>
            <div className="price">
              <strong>{currency === "idr" ? "Rp 249rb" : "$15"}</strong>
              <span data-i18n="per3Months">{t("per3Months")}</span>
            </div>
            <p className="plan-description" data-i18n="growthDescription">{t("growthDescription")}</p>
            <ul className="plan-benefits">
              <li data-i18n="growthBenefit1">✓ {t("growthBenefit1")}</li>
              <li>✓ {t("growthBenefit2")}</li>
              <li data-i18n="growthBenefit3">✓ {t("growthBenefit3")}</li>
              <li data-i18n="growthBenefit4">✓ {t("growthBenefit4")}</li>
            </ul>
            <CtaButton label={t("selectGrowth")} variant="primary" />
          </article>

          <article className="pricing-card reveal">
            <span className="plan-label" data-i18n="plan3">{t("plan3")}</span>
            <h2>Pro</h2>
            <div className="price">
              <strong>{currency === "idr" ? "Rp 799rb" : "$49"}</strong>
              <span data-i18n="perYear">{t("perYear")}</span>
            </div>
            <p className="plan-description" data-i18n="proDescription">{t("proDescription")}</p>
            <ul className="plan-benefits">
              <li data-i18n="proBenefit1">✓ {t("proBenefit1")}</li>
              <li data-i18n="proBenefit2">✓ {t("proBenefit2")}</li>
              <li data-i18n="proBenefit3">✓ {t("proBenefit3")}</li>
              <li data-i18n="proBenefit4">✓ {t("proBenefit4")}</li>
            </ul>
            <CtaButton label={t("selectPro")} variant="secondary" />
          </article>
        </div>
        <p className="pricing-fixed-note container" data-i18n="currencyNote">
          {t("currencyNote")}
        </p>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="section pricing-comparison">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="compareEyebrow">{t("compareEyebrow")}</span>
            <h2 data-i18n="compareTitle">{t("compareTitle")}</h2>
            <p data-i18n="compareCopy">{t("compareCopy")}</p>
          </div>
          <div className="comparison-table-wrap reveal">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th data-i18n="featureColumn">{t("featureColumn")}</th>
                  <th>Starter</th>
                  <th>Growth</th>
                  <th>Pro</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-i18n="compareActivePage">{t("compareActivePage")}</td>
                  <td>1</td>
                  <td>1</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td data-i18n="compareTemplate">{t("compareTemplate")}</td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td data-i18n="compareDashboard">{t("compareDashboard")}</td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td>{t("compareDomain")}</td>
                  <td>—</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td data-i18n="compareInsights">{t("compareInsights")}</td>
                  <td>—</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td data-i18n="compareBranding">{t("compareBranding")}</td>
                  <td>—</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td data-i18n="compareSupport">{t("compareSupport")}</td>
                  <td>—</td>
                  <td>—</td>
                  <td>✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section pricing-faq" id="faq">
        <div className="container pricing-faq-grid">
          <div className="section-heading reveal">
            <span className="eyebrow">FAQ</span>
            <h2 data-i18n="faqTitle">{t("faqTitle")}</h2>
            <p data-i18n="faqCopy">{t("faqCopy")}</p>
          </div>
          <div className="faq-list reveal">
            <details open>
              <summary data-i18n="faq1Question">{t("faq1Question")}</summary>
              <p data-i18n="faq1Answer">{t("faq1Answer")}</p>
            </details>
            <details>
              <summary data-i18n="faq2Question">{t("faq2Question")}</summary>
              <p data-i18n="faq2Answer">{t("faq2Answer")}</p>
            </details>
            <details>
              <summary data-i18n="faq3Question">{t("faq3Question")}</summary>
              <p data-i18n="faq3Answer">{t("faq3Answer")}</p>
            </details>
            <details>
              <summary data-i18n="faq4Question">{t("faq4Question")}</summary>
              <p data-i18n="faq4Answer">{t("faq4Answer")}</p>
            </details>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section pricing-final-cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <span className="eyebrow" data-i18n="ctaEyebrow">{t("ctaEyebrow")}</span>
              <h2 data-i18n="ctaTitle">{t("ctaTitle")}</h2>
              <p data-i18n="ctaCopy">{t("ctaCopy")}</p>
            </div>
            <Link className="btn btn-light" href="/#template" data-i18n="viewTemplates">
              {t("viewTemplates")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

