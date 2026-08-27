"use client";

import React from "react";
import { useTranslations } from "next-intl";

export default function TermsPage() {
  const t = useTranslations("TermsOfService");

  return (
    <main id="top" className="info-page">
      {/* ── HERO ── */}
      <section className="info-hero">
        <div className="container info-hero-inner reveal">
          <span className="eyebrow" data-i18n="legalEyebrow">{t("heroEyebrow")}</span>
          <h1 data-i18n="termTitle">{t("heroTitle")}</h1>
          <p data-i18n="termIntro">{t("heroCopy")}</p>
          <span className="info-updated" data-i18n="updated">
            {t("lastUpdated")}
          </span>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="section info-section">
        <div className="container info-layout">
          <aside className="info-sidebar reveal">
            <span className="info-sidebar-label" data-i18n="onThisPage">{t("onThisPage")}</span>
            <a href="#penerimaan" data-i18n="termNav1">{t("navAcceptance")}</a>
            <a href="#layanan" data-i18n="termNav2">{t("navScope")}</a>
            <a href="#pengguna" data-i18n="termNav3">{t("navUser")}</a>
            <a href="#pembayaran" data-i18n="termNav4">{t("navPayment")}</a>
            <a href="#batasan" data-i18n="termNav5">{t("navLimits")}</a>
          </aside>
          <article className="info-content info-document">
            <section className="info-card reveal" id="penerimaan">
              <span className="info-number">01</span>
              <h2 data-i18n="term1Title">{t("sec1Title")}</h2>
              <p data-i18n="term1Copy">{t("sec1Copy")}</p>
            </section>
            <section className="info-card reveal" id="layanan">
              <span className="info-number">02</span>
              <h2 data-i18n="term2Title">{t("sec2Title")}</h2>
              <p data-i18n="term2Copy">{t("sec2Copy")}</p>
            </section>
            <section className="info-card reveal" id="pengguna">
              <span className="info-number">03</span>
              <h2 data-i18n="term3Title">{t("sec3Title")}</h2>
              <p data-i18n="term3Copy">{t("sec3Copy")}</p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">04</span>
              <h2 data-i18n="term4Title">{t("sec4Title")}</h2>
              <p data-i18n="term4Copy">{t("sec4Copy")}</p>
            </section>
            <section className="info-card reveal" id="pembayaran">
              <span className="info-number">05</span>
              <h2 data-i18n="term5Title">{t("sec5Title")}</h2>
              <p data-i18n="term5Copy">{t("sec5Copy")}</p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">06</span>
              <h2 data-i18n="term6Title">{t("sec6Title")}</h2>
              <p data-i18n="term6Copy">{t("sec6Copy")}</p>
            </section>
            <section className="info-card reveal" id="batasan">
              <span className="info-number">07</span>
              <h2 data-i18n="term7Title">{t("sec7Title")}</h2>
              <p data-i18n="term7Copy">{t("sec7Copy")}</p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">08</span>
              <h2 data-i18n="term8Title">{t("sec8Title")}</h2>
              <p data-i18n="term8Copy">{t("sec8Copy")}</p>
            </section>
          </article>
        </div>
      </section>
    </main>
  );
}

