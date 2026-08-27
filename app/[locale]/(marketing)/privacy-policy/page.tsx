"use client";

import React from "react";
import { useTranslations } from "next-intl";

export default function PrivacyPage() {
  const t = useTranslations("PrivacyPolicy");

  return (
    <main id="top" className="info-page">
      {/* ── HERO ── */}
      <section className="info-hero">
        <div className="container info-hero-inner reveal">
          <span className="eyebrow" data-i18n="legalEyebrow">{t("heroEyebrow")}</span>
          <h1 data-i18n="privacyTitle">{t("heroTitle")}</h1>
          <p data-i18n="privacyIntro">{t("heroCopy")}</p>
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
            <a href="#data" data-i18n="privacyNav1">{t("navData")}</a>
            <a href="#penggunaan" data-i18n="privacyNav2">{t("navUsage")}</a>
            <a href="#penyimpanan" data-i18n="privacyNav3">{t("navStorage")}</a>
            <a href="#hak" data-i18n="privacyNav4">{t("navRights")}</a>
            <a href="#perubahan" data-i18n="privacyNav5">{t("navChanges")}</a>
          </aside>
          <article className="info-content info-document">
            <section className="info-card reveal" id="data">
              <span className="info-number">01</span>
              <h2 data-i18n="privacy1Title">{t("sec1Title")}</h2>
              <p data-i18n="privacy1Copy">{t("sec1Copy")}</p>
            </section>
            <section className="info-card reveal" id="penggunaan">
              <span className="info-number">02</span>
              <h2 data-i18n="privacy2Title">{t("sec2Title")}</h2>
              <p data-i18n="privacy2Copy">{t("sec2Copy")}</p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">03</span>
              <h2 data-i18n="privacy3Title">{t("sec3Title")}</h2>
              <p data-i18n="privacy3Copy">{t("sec3Copy")}</p>
            </section>
            <section className="info-card reveal" id="penyimpanan">
              <span className="info-number">04</span>
              <h2 data-i18n="privacy4Title">{t("sec4Title")}</h2>
              <p data-i18n="privacy4Copy">{t("sec4Copy")}</p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">05</span>
              <h2 data-i18n="privacy5Title">{t("sec5Title")}</h2>
              <p data-i18n="privacy5Copy">{t("sec5Copy")}</p>
            </section>
            <section className="info-card reveal" id="hak">
              <span className="info-number">06</span>
              <h2 data-i18n="privacy6Title">{t("sec6Title")}</h2>
              <p data-i18n="privacy6Copy">{t("sec6Copy")}</p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">07</span>
              <h2 data-i18n="privacy7Title">{t("sec7Title")}</h2>
              <p data-i18n="privacy7Copy">{t("sec7Copy")}</p>
            </section>
            <section className="info-card reveal" id="perubahan">
              <span className="info-number">08</span>
              <h2 data-i18n="privacy8Title">{t("sec8Title")}</h2>
              <p data-i18n="privacy8Copy">{t("sec8Copy")}</p>
            </section>
          </article>
        </div>
      </section>
    </main>
  );
}

