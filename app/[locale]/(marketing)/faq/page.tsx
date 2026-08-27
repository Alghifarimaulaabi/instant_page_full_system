"use client";

import React from "react";
import { useTranslations } from "next-intl";

export default function FaqPage() {
  const t = useTranslations("FaqPage");

  return (
    <main id="top" className="info-page">
      {/* ── HERO ── */}
      <section className="info-hero">
        <div className="container info-hero-inner reveal">
          <span className="eyebrow" data-i18n="faqEyebrow">{t("faqEyebrow")}</span>
          <h1 data-i18n="faqTitle">{t("faqTitle")}</h1>
          <p data-i18n="faqIntro">{t("faqIntro")}</p>
        </div>
      </section>

      {/* ── FAQ CONTENT ── */}
      <section className="section info-section">
        <div className="container info-layout">
          <aside className="info-sidebar reveal" aria-label={t("onThisPage")} data-i18n-aria-label="faqCategoryLabel">
            <span className="info-sidebar-label" data-i18n="onThisPage">{t("onThisPage")}</span>
            <a href="#umum" data-i18n="faqGeneral">{t("faqGeneral")}</a>
            <a href="#template-paket" data-i18n="faqTemplatesPlans">{t("faqTemplatesPlans")}</a>
            <a href="#editor-publikasi" data-i18n="faqEditorPublish">{t("faqEditorPublish")}</a>
          </aside>

          <div className="info-content">
            <section className="info-card reveal" id="umum">
              <span className="eyebrow" data-i18n="faqGeneral">{t("faqGeneral")}</span>
              <h2 data-i18n="faqGeneralTitle">{t("faqGeneralTitle")}</h2>
              <div className="faq-list">
                <details open>
                  <summary data-i18n="q1">{t("q1")}</summary>
                  <p data-i18n="a1">{t("a1")}</p>
                </details>
                <details>
                  <summary data-i18n="q2">{t("q2")}</summary>
                  <p data-i18n="a2">{t("a2")}</p>
                </details>
                <details>
                  <summary data-i18n="q3">{t("q3")}</summary>
                  <p data-i18n="a3">{t("a3")}</p>
                </details>
              </div>
            </section>

            <section className="info-card reveal" id="template-paket">
              <span className="eyebrow" data-i18n="faqTemplatesPlans">{t("faqTemplatesPlans")}</span>
              <h2 data-i18n="faqTemplatesTitle">{t("faqTemplatesTitle")}</h2>
              <div className="faq-list">
                <details>
                  <summary data-i18n="q4">{t("q4")}</summary>
                  <p data-i18n="a4">{t("a4")}</p>
                </details>
                <details>
                  <summary data-i18n="q5">{t("q5")}</summary>
                  <p data-i18n="a5">{t("a5")}</p>
                </details>
                <details>
                  <summary data-i18n="q6">{t("q6")}</summary>
                  <p data-i18n="a6">{t("a6")}</p>
                </details>
                <details>
                  <summary data-i18n="q7">{t("q7")}</summary>
                  <p data-i18n="a7">{t("a7")}</p>
                </details>
              </div>
            </section>

            <section className="info-card reveal" id="editor-publikasi">
              <span className="eyebrow" data-i18n="faqEditorPublish">{t("faqEditorPublish")}</span>
              <h2 data-i18n="faqEditorTitle">{t("faqEditorTitle")}</h2>
              <div className="faq-list">
                <details>
                  <summary data-i18n="q8">{t("q8")}</summary>
                  <p data-i18n="a8">{t("a8")}</p>
                </details>
                <details>
                  <summary data-i18n="q9">{t("q9")}</summary>
                  <p data-i18n="a9">{t("a9")}</p>
                </details>
                <details>
                  <summary data-i18n="q10">{t("q10")}</summary>
                  <p data-i18n="a10">{t("a10")}</p>
                </details>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}

