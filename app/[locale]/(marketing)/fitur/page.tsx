"use client";

import React from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { CtaButton } from "@/components/marketing/CtaButton";

export default function FeaturesPage() {
  const t = useTranslations("FeaturesPage");
  const tCommon = useTranslations("Common");

  return (
    <main id="top" className="features-page">
      {/* ── HERO ── */}
      <section className="features-hero">
        <div className="container features-hero-grid">
          <div className="features-hero-copy reveal">
            <span className="eyebrow" data-i18n="heroEyebrow">{t("heroEyebrow")}</span>
            <h1 data-i18n="heroTitle">{t("heroTitle")}</h1>
            <p data-i18n="heroCopy">{t("heroCopy")}</p>
            <div className="hero-actions">
              <CtaButton label={t("tryNow")} showArrow />
              <Link className="btn btn-secondary" href="/#template" data-i18n="viewTemplates">
                {t("viewTemplates")}
              </Link>
            </div>
          </div>

          <div
            className="features-hero-panel reveal"
            aria-label={t("panelLabel")}
            data-i18n-aria-label="featureSummary"
          >
            <div className="feature-panel-top">
              <span data-i18n="panelLabel">{t("panelLabel")}</span>
              <b data-i18n="readyStatus">{t("readyStatus")}</b>
            </div>
            <div className="feature-panel-preview">
              <div className="feature-panel-nav">
                <i />
                <i />
                <i />
              </div>
              <div className="feature-panel-hero">
                <span />
                <strong />
                <p />
                <button type="button" aria-label="Preview CTA" />
              </div>
              <div className="feature-panel-cards">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="feature-panel-footer">
              <span>
                <i>✓</i>
                <b data-i18n="mobileReady">{t("mobileReady")}</b>
              </span>
              <span>
                <i>✓</i>
                <b data-i18n="clearCta">{t("clearCta")}</b>
              </span>
              <span>
                <i>✓</i>
                <b data-i18n="fastSetup">{t("fastSetup")}</b>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FITUR UTAMA ── */}
      <section className="section features-core">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="coreEyebrow">{t("coreEyebrow")}</span>
            <h2 data-i18n="coreTitle">{t("coreTitle")}</h2>
            <p data-i18n="coreCopy">{t("coreCopy")}</p>
          </div>
          <div className="features-card-grid">
            <article className="product-feature-card reveal">
              <span>01</span>
              <h3 data-i18n="feature1Title">{t("feature1Title")}</h3>
              <p data-i18n="feature1Copy">{t("feature1Copy")}</p>
            </article>
            <article className="product-feature-card reveal">
              <span>02</span>
              <h3 data-i18n="feature2Title">{t("feature2Title")}</h3>
              <p data-i18n="feature2Copy">{t("feature2Copy")}</p>
            </article>
            <article className="product-feature-card reveal">
              <span>03</span>
              <h3 data-i18n="feature3Title">{t("feature3Title")}</h3>
              <p data-i18n="feature3Copy">{t("feature3Copy")}</p>
            </article>
            <article className="product-feature-card reveal">
              <span>04</span>
              <h3 data-i18n="feature4Title">{t("feature4Title")}</h3>
              <p data-i18n="feature4Copy">{t("feature4Copy")}</p>
            </article>
            <article className="product-feature-card reveal">
              <span>05</span>
              <h3 data-i18n="feature5Title">{t("feature5Title")}</h3>
              <p data-i18n="feature5Copy">{t("feature5Copy")}</p>
            </article>
            <article className="product-feature-card reveal">
              <span>06</span>
              <h3 data-i18n="feature6Title">{t("feature6Title")}</h3>
              <p data-i18n="feature6Copy">{t("feature6Copy")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── ALUR SEDERHANA ── */}
      <section className="section features-flow">
        <div className="container">
          <div className="features-flow-heading reveal">
            <div className="section-heading">
              <span className="eyebrow" data-i18n="flowEyebrow">{t("flowEyebrow")}</span>
              <h2 data-i18n="flowTitle">{t("flowTitle")}</h2>
            </div>
            <p data-i18n="flowCopy">{t("flowCopy")}</p>
          </div>
          <div className="features-flow-list">
            <article className="feature-flow-step reveal">
              <strong>01</strong>
              <div>
                <h3 data-i18n="flow1Title">{t("flow1Title")}</h3>
                <p data-i18n="flow1Copy">{t("flow1Copy")}</p>
              </div>
            </article>
            <article className="feature-flow-step reveal">
              <strong>02</strong>
              <div>
                <h3 data-i18n="flow2Title">{t("flow2Title")}</h3>
                <p data-i18n="flow2Copy">{t("flow2Copy")}</p>
              </div>
            </article>
            <article className="feature-flow-step reveal">
              <strong>03</strong>
              <div>
                <h3 data-i18n="flow3Title">{t("flow3Title")}</h3>
                <p data-i18n="flow3Copy">{t("flow3Copy")}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── OUTCOMES ── */}
      <section className="section features-outcomes">
        <div className="container features-outcomes-grid">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="outcomeEyebrow">{t("outcomeEyebrow")}</span>
            <h2 data-i18n="outcomeTitle">{t("outcomeTitle")}</h2>
            <p data-i18n="outcomeCopy">{t("outcomeCopy")}</p>
          </div>
          <div className="outcome-grid reveal">
            <article>
              <span>↗</span>
              <h3>{t("leadsTitle")}</h3>
              <p data-i18n="leadsCopy">{t("leadsCopy")}</p>
            </article>
            <article>
              <span>↗</span>
              <h3>{t("salesTitle")}</h3>
              <p data-i18n="salesCopy">{t("salesCopy")}</p>
            </article>
            <article>
              <span>↗</span>
              <h3>{t("bookingTitle")}</h3>
              <p data-i18n="bookingCopy">{t("bookingCopy")}</p>
            </article>
            <article>
              <span>↗</span>
              <h3>{t("ticketingTitle")}</h3>
              <p data-i18n="ticketingCopy">{t("ticketingCopy")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section features-final-cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <span className="eyebrow" data-i18n="ctaEyebrow">{t("ctaEyebrow")}</span>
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

