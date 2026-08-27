"use client";

import React from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { CtaButton } from "@/components/marketing/CtaButton";

export default function AboutPage() {
  const t = useTranslations("AboutPage");
  const tCommon = useTranslations("Common");

  return (
    <main id="top" className="about-page">
      {/* ── HERO ── */}
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-copy reveal">
            <span className="eyebrow" data-i18n="heroEyebrow">{t("heroEyebrow")}</span>
            <h1 data-i18n="heroTitle">{t("heroTitle")}</h1>
            <p data-i18n="heroCopy">{t("heroCopy")}</p>
            <div className="hero-actions">
              <CtaButton label={t("tryNow")} showArrow />
              <a className="btn btn-secondary" href="#cerita" data-i18n="readStory">
                {t("readStory")}
              </a>
            </div>
          </div>
          <div
            className="about-hero-visual reveal"
            aria-label={t("visualLabel")}
            data-i18n-aria-label="principleLabel"
          >
            <span className="about-visual-label" data-i18n="visualLabel">
              {t("visualLabel")}
            </span>
            <div className="about-principle about-principle-one">
              <strong>01</strong>
              <span data-i18n="onePage">{t("onePage")}</span>
            </div>
            <div className="about-principle about-principle-two">
              <strong>02</strong>
              <span data-i18n="oneOffer">{t("oneOffer")}</span>
            </div>
            <div className="about-principle about-principle-three">
              <strong>03</strong>
              <span data-i18n="oneGoal">{t("oneGoal")}</span>
            </div>
            <div className="about-visual-mark" aria-hidden="true">
              ▲
            </div>
          </div>
        </div>
      </section>

      {/* ── CERITA ── */}
      <section className="section about-story" id="cerita">
        <div className="container about-story-grid">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="storyEyebrow">{t("storyEyebrow")}</span>
            <h2 data-i18n="storyTitle">{t("storyTitle")}</h2>
          </div>
          <div className="about-story-copy reveal">
            <p data-i18n="storyCopy1">{t("storyCopy1")}</p>
            <p data-i18n="storyCopy2">{t("storyCopy2")}</p>
            <div className="story-highlight">
              <span data-i18n="brandPromiseLabel">{t("brandPromiseLabel")}</span>
              <strong data-i18n="brandPromise">
                {t("brandPromise")}
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* ── BELIEFS ── */}
      <section className="section about-beliefs">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="beliefEyebrow">{t("beliefEyebrow")}</span>
            <h2 data-i18n="beliefTitle">{t("beliefTitle")}</h2>
            <p data-i18n="beliefCopy">{t("beliefCopy")}</p>
          </div>
          <div className="belief-grid">
            <article className="belief-card reveal">
              <span>01</span>
              <h3 data-i18n="beliefEasyTitle">{t("beliefEasyTitle")}</h3>
              <p data-i18n="beliefEasyCopy">{t("beliefEasyCopy")}</p>
            </article>
            <article className="belief-card featured reveal">
              <span>02</span>
              <h3 data-i18n="beliefTemplateTitle">{t("beliefTemplateTitle")}</h3>
              <p data-i18n="beliefTemplateCopy">{t("beliefTemplateCopy")}</p>
            </article>
            <article className="belief-card reveal">
              <span>03</span>
              <h3 data-i18n="beliefFocusTitle">{t("beliefFocusTitle")}</h3>
              <p data-i18n="beliefFocusCopy">{t("beliefFocusCopy")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── HELP STEPS ── */}
      <section className="section about-help">
        <div className="container">
          <div className="about-help-heading reveal">
            <div className="section-heading">
              <span className="eyebrow" data-i18n="helpEyebrow">{t("helpEyebrow")}</span>
              <h2 data-i18n="helpTitle">{t("helpTitle")}</h2>
            </div>
            <p data-i18n="helpIntro">{t("helpIntro")}</p>
          </div>
          <div className="help-steps">
            <article className="help-step reveal">
              <span>01</span>
              <h3 data-i18n="helpStep1Title">{t("helpStep1Title")}</h3>
              <p data-i18n="helpStep1Copy">{t("helpStep1Copy")}</p>
            </article>
            <article className="help-step reveal">
              <span>02</span>
              <h3 data-i18n="helpStep2Title">{t("helpStep2Title")}</h3>
              <p data-i18n="helpStep2Copy">{t("helpStep2Copy")}</p>
            </article>
            <article className="help-step reveal">
              <span>03</span>
              <h3 data-i18n="helpStep3Title">{t("helpStep3Title")}</h3>
              <p data-i18n="helpStep3Copy">{t("helpStep3Copy")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── AUDIENCE ── */}
      <section className="section about-audience">
        <div className="container about-audience-grid">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="audienceEyebrow">{t("audienceEyebrow")}</span>
            <h2 data-i18n="audienceTitle">{t("audienceTitle")}</h2>
            <p data-i18n="audienceCopy">{t("audienceCopy")}</p>
          </div>
          <div className="audience-list reveal" aria-label="Target pengguna">
            <span>{t("audienceUmkm")}</span>
            <span data-i18n="audienceServices">{t("audienceServices")}</span>
            <span>{t("audienceEo")}</span>
            <span data-i18n="audienceCreators">{t("audienceCreators")}</span>
            <span data-i18n="audienceDigital">{t("audienceDigital")}</span>
            <span data-i18n="audienceClinic">{t("audienceClinic")}</span>
            <span data-i18n="audienceCafe">{t("audienceCafe")}</span>
            <span data-i18n="audienceFashion">{t("audienceFashion")}</span>
            <span>{t("audienceFreelancer")}</span>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section about-final-cta">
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

