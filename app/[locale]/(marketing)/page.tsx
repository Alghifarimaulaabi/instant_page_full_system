"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { CtaButton } from "@/components/marketing/CtaButton";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

export default function HomePage() {
  const t = useTranslations("HomePage");
  const tCommon = useTranslations("Common");

  // Question step choices state
  const [choiceType, setChoiceType] = useState("product");
  const [choiceGoal, setChoiceGoal] = useState("leads");

  // Showcase slider state
  const [activeTemplateIdx, setActiveTemplateIdx] = useState(0);

  // Currency toggle state
  const [currency, setCurrency] = useState<"idr" | "usd">("idr");

  const templatesData = [
    {
      id: "klinik-gigi",
      name: t("tplKlinikGigiName"),
      desc: t("tplKlinikGigiDesc"),
      thumb: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
      benefits: [t("tplKlinikGigiB1"), t("tplKlinikGigiB2"), t("tplKlinikGigiB3")],
    },
    {
      id: "klinik-hewan",
      name: t("tplKlinikHewanName"),
      desc: t("tplKlinikHewanDesc"),
      thumb: "/assets/themes_thumbs/tema-klinik-hewan-thumbs.svg",
      benefits: [t("tplKlinikHewanB1"), t("tplKlinikHewanB2"), t("tplKlinikHewanB3")],
    },
    {
      id: "ebook",
      name: t("tplEbookName"),
      desc: t("tplEbookDesc"),
      thumb: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
      benefits: [t("tplEbookB1"), t("tplEbookB2"), t("tplEbookB3")],
    },
    {
      id: "webinar",
      name: t("tplWebinarName"),
      desc: t("tplWebinarDesc"),
      thumb: "/assets/themes_thumbs/tema-webinar-thumbs.jpg",
      benefits: [t("tplWebinarB1"), t("tplWebinarB2"), t("tplWebinarB3")],
    },
    {
      id: "cafe",
      name: t("tplCafeName"),
      desc: t("tplCafeDesc"),
      thumb: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
      benefits: [t("tplCafeB1"), t("tplCafeB2"), t("tplCafeB3")],
    },
    {
      id: "fashion",
      name: t("tplFashionName"),
      desc: t("tplFashionDesc"),
      thumb: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
      benefits: [t("tplFashionB1"), t("tplFashionB2"), t("tplFashionB3")],
    },
  ];

  const currentTemplate = templatesData[activeTemplateIdx];

  const handlePrevTemplate = () => {
    setActiveTemplateIdx((prev) => (prev > 0 ? prev - 1 : templatesData.length - 1));
  };

  const handleNextTemplate = () => {
    setActiveTemplateIdx((prev) => (prev < templatesData.length - 1 ? prev + 1 : 0));
  };

  const typeLabels: Record<string, string> = {
    product: t("typeProduct"),
    service: t("typeService"),
    event: t("typeEvent"),
    class: t("typeClass"),
    campaign: t("typeCampaign"),
  };

  const goalLabels: Record<string, string> = {
    leads: t("goalLeads"),
    sales: t("goalSales"),
    booking: t("goalBooking"),
    ticketing: t("goalTicketing"),
  };

  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <span className="eyebrow" data-i18n="heroEyebrow">
              {t("heroEyebrow")}
            </span>
            <h1 data-i18n="heroTitle">{t("heroTitle")}</h1>
            <p data-i18n="heroCopy">{t("heroCopy")}</p>
            <div className="hero-actions">
              <CtaButton label={t("heroCta")} showArrow />
              <a className="btn btn-secondary" href="#template" data-i18n="viewTemplates">
                {t("viewTemplates")}
              </a>
            </div>
            <div className="microcopy">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m5 12 4 4L19 6" />
              </svg>
              <span data-i18n="heroMicrocopy">{t("heroMicrocopy")}</span>
            </div>
            <div className="chips" aria-label="Kebutuhan promosi">
              <span className="chip" data-i18n="typeProduct">{t("typeProduct")}</span>
              <span className="chip" data-i18n="typeService">{t("typeService")}</span>
              <span className="chip">{t("typeEvent")}</span>
              <span className="chip" data-i18n="typeClass">{t("typeClass")}</span>
              <span className="chip">{t("typeCampaign")}</span>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-photo">
              <img
                src="/assets/hero-business-owner.png"
                alt="Pemilik bisnis tersenyum melihat hasil promosi dari ponsel"
                width="1024"
                height="1280"
              />
            </div>
            <div className="metric-card metric-one">
              <span data-i18n="leadsToday">{t("leadsToday")}</span>
              <strong>324</strong>
              <b>↗ +42%</b>
            </div>
            <div className="metric-card metric-two">
              <span data-i18n="salesWeek">{t("salesWeek")}</span>
              <strong data-i18n="increased">{t("increased")}</strong>
              <b>↗ +187%</b>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY LANDING PAGE ── */}
      <section className="section why" id="fitur">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="whyEyebrow">{t("whyEyebrow")}</span>
            <h2 data-i18n="whyTitle">{t("whyTitle")}</h2>
            <p data-i18n="whyCopy">{t("whyCopy")}</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card reveal">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v2M22 12h-2M12 22v-2M2 12h2" />
                </svg>
              </div>
              <h3 data-i18n="featureFocusTitle">{t("featureFocusTitle")}</h3>
              <p data-i18n="featureFocusCopy">{t("featureFocusCopy")}</p>
            </article>
            <article className="feature-card reveal">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <path d="M3 9h18M7 6.5h.01" />
                </svg>
              </div>
              <h3 data-i18n="featureWebsiteTitle">{t("featureWebsiteTitle")}</h3>
              <p data-i18n="featureWebsiteCopy">{t("featureWebsiteCopy")}</p>
            </article>
            <article className="feature-card reveal">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="8" cy="8" r="4" />
                  <circle cx="16" cy="16" r="4" />
                  <path d="m11 11 2 2" />
                </svg>
              </div>
              <h3 data-i18n="featureSocialTitle">{t("featureSocialTitle")}</h3>
              <p data-i18n="featureSocialCopy">{t("featureSocialCopy")}</p>
            </article>
            <article className="feature-card reveal">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 6h13M8 12h13M8 18h13" />
                  <circle cx="3" cy="6" r="1" />
                  <circle cx="3" cy="12" r="1" />
                  <circle cx="3" cy="18" r="1" />
                </svg>
              </div>
              <h3 data-i18n="featureLinktreeTitle">{t("featureLinktreeTitle")}</h3>
              <p data-i18n="featureLinktreeCopy">{t("featureLinktreeCopy")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── CARA KERJA ── */}
      <section className="section" id="cara-kerja">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="howEyebrow">{t("howEyebrow")}</span>
            <h2 data-i18n="howTitle">{t("howTitle")}</h2>
            <p data-i18n="howCopy">{t("howCopy")}</p>
          </div>
          <div className="how-grid">
            <article className="question-card reveal">
              <span className="step-number">01</span>
              <h3 data-i18n="questionTypeTitle">{t("questionTypeTitle")}</h3>
              <p data-i18n="questionTypeCopy">{t("questionTypeCopy")}</p>
              <div className="choice-group" data-choice-group="type">
                {[
                  { key: "product", label: t("typeProduct") },
                  { key: "service", label: t("typeService") },
                  { key: "event", label: t("typeEvent") },
                  { key: "class", label: t("typeClass") },
                  { key: "campaign", label: t("typeCampaign") },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`choice ${choiceType === item.key ? "active" : ""}`}
                    onClick={() => setChoiceType(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </article>
            <article className="question-card reveal">
              <span className="step-number">02</span>
              <h3 data-i18n="questionGoalTitle">{t("questionGoalTitle")}</h3>
              <p data-i18n="questionGoalCopy">{t("questionGoalCopy")}</p>
              <div className="choice-group" data-choice-group="goal">
                {[
                  { key: "leads", label: t("goalLeads") },
                  { key: "sales", label: t("goalSales") },
                  { key: "booking", label: t("goalBooking") },
                  { key: "ticketing", label: t("goalTicketing") },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`choice ${choiceGoal === item.key ? "active" : ""}`}
                    onClick={() => setChoiceGoal(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </article>
            <article className="result-card reveal">
              <div>
                <span className="eyebrow" data-i18n="resultEyebrow">{t("resultEyebrow")}</span>
                <h3 data-i18n="resultTitle">{t("resultTitle")}</h3>
                <p id="recommendation-copy">
                  {t("recommendationText", {
                    type: typeLabels[choiceType] || choiceType,
                    goal: goalLabels[choiceGoal] || choiceGoal,
                  })}
                </p>
              </div>
              <CtaButton
                label={t("recommendationCta")}
                variant="light"
                href={`/wizard?type=${choiceType}&goal=${choiceGoal}`}
              />
            </article>
          </div>
        </div>
      </section>

      {/* ── SHOWCASE TEMPLATE ── */}
      <section className="section showcase" id="template">
        <div className="container">
          <div className="showcase-top">
            <div className="section-heading reveal">
              <span className="eyebrow" data-i18n="showcaseEyebrow">{t("showcaseEyebrow")}</span>
              <h2 data-i18n="showcaseTitle">{t("showcaseTitle")}</h2>
              <p data-i18n="showcaseCopy">{t("showcaseCopy")}</p>
            </div>
            <div className="slider-controls reveal" aria-label="Navigasi template slider">
              <button
                className="icon-btn slider-nav-btn"
                id="prev-template"
                type="button"
                onClick={handlePrevTemplate}
                aria-label={t("prevTemplate")}
              >
                <ChevronLeft className="w-5 h-5 text-current" />
              </button>
              <button
                className="icon-btn slider-nav-btn"
                id="next-template"
                type="button"
                onClick={handleNextTemplate}
                aria-label={t("nextTemplate")}
              >
                <ChevronRight className="w-5 h-5 text-current" />
              </button>
            </div>
          </div>

          <div className="category-row reveal" id="category-row" aria-label="Kategori template">
            {templatesData.map((tpl, i) => (
              <button
                key={tpl.id}
                type="button"
                className={`category ${i === activeTemplateIdx ? "active" : ""}`}
                onClick={() => setActiveTemplateIdx(i)}
              >
                {tpl.name}
              </button>
            ))}
          </div>

          <div className="template-stage reveal">
            <div className="preview-wrap">
              <div className="browser-frame">
                <div className="browser-bar">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="template-art" id="template-art">
                  <img
                    className="template-thumbnail"
                    id="template-thumbnail"
                    src={currentTemplate.thumb}
                    alt={`Preview landing page ${currentTemplate.name}`}
                    width="1024"
                    height="1024"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
            <aside className="template-detail">
              <span className="featured-label" data-i18n="featuredTemplate">{t("featuredTemplate")}</span>
              <h3 id="template-name">{currentTemplate.name}</h3>
              <p id="template-description">{currentTemplate.desc}</p>
              <ul className="benefits" id="template-benefits">
                {currentTemplate.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="template-meta">
                <CtaButton
                  label={t("tryTemplate")}
                  variant="light"
                  href={`/wizard?template=${currentTemplate.id}`}
                />
                <span className="slide-count" id="slide-count">
                  {String(activeTemplateIdx + 1).padStart(2, "0")} / {String(templatesData.length).padStart(2, "0")}
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── PROMO ── */}
      <section className="promo">
        <div className="container promo-card reveal">
          <div className="promo-copy">
            <span className="eyebrow" data-i18n="promoEyebrow">{t("promoEyebrow")}</span>
            <h2 data-i18n="promoTitle">{t("promoTitle")}</h2>
            <p data-i18n="promoCopy">{t("promoCopy")}</p>
            <a className="btn btn-light" href="#harga" data-i18n="claimPromo">
              {t("claimPromo")}
            </a>
          </div>
          <aside className="promo-offer">
            <small data-i18n="launchDiscount">{t("launchDiscount")}</small>
            <strong>40% OFF</strong>
            <p data-i18n="promoTerms">{t("promoTerms")}</p>
            <div className="promo-rule" />
            <div className="promo-note">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 8v4l3 3" />
                <circle cx="12" cy="12" r="9" />
              </svg>
              <span data-i18n="promoNote">{t("promoNote")}</span>
            </div>
          </aside>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="section" id="harga">
        <div className="container">
          <div className="pricing-top">
            <div className="section-heading reveal">
              <span className="eyebrow" data-i18n="pricingEyebrow">{t("pricingEyebrow")}</span>
              <h2 data-i18n="pricingTitle">{t("pricingTitle")}</h2>
              <p data-i18n="pricingCopy">{t("pricingCopy")}</p>
            </div>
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
          <div className="pricing-grid">
            <article className="pricing-card reveal">
              <span className="plan-label" data-i18n="plan1">{t("plan1")}</span>
              <h3>Starter</h3>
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
              <CtaButton label={tCommon("selectPlan")} variant="secondary" />
            </article>

            <article className="pricing-card featured reveal">
              <span className="plan-label" data-i18n="plan2">{t("plan2")}</span>
              <span className="recommended" data-i18n="recommended">{t("recommended")}</span>
              <h3>Growth</h3>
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
              <CtaButton label={tCommon("selectPlan")} variant="primary" />
            </article>

            <article className="pricing-card reveal">
              <span className="plan-label" data-i18n="plan3">{t("plan3")}</span>
              <h3>Pro</h3>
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
              <CtaButton label={tCommon("selectPlan")} variant="secondary" />
            </article>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section" id="cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <h2 data-i18n="ctaTitle">{t("ctaTitle")}</h2>
              <p data-i18n="ctaCopy">{t("ctaCopy")}</p>
            </div>
            <CtaButton label={tCommon("tryNowArrow")} variant="light" />
          </div>
        </div>
      </section>
    </main>
  );
}

