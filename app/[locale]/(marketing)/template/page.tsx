"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";

interface TemplateItem {
  id: string;
  num: string;
  name: string;
  category: "business" | "event" | "digital" | "lifestyle";
  categoryLabel: string;
  desc: string;
  tags: string[];
  thumb: string;
  wizardType: string;
}

export default function TemplatesPage() {
  const t = useTranslations("TemplatesPage");
  const locale = useLocale();
  const isEn = locale === "en";
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const templates: TemplateItem[] = [
    {
      id: "klinik-gigi",
      num: "01",
      name: isEn ? "Dental Clinic Promo" : "Klinik Gigi Promo",
      category: "business",
      categoryLabel: isEn ? "Clinic" : "Klinik",
      desc: isEn
        ? "Designed for dental services, patient bookings, clinical highlights, and WhatsApp CTA."
        : "Untuk layanan, booking pasien, benefit, dan CTA WhatsApp.",
      tags: ["Booking", "WhatsApp", "Service"],
      thumb: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
      wizardType: "klinik-gigi",
    },
    {
      id: "klinik-hewan",
      num: "02",
      name: isEn ? "Petcare Vet Clinic" : "Klinik Hewan Care",
      category: "business",
      categoryLabel: isEn ? "Clinic" : "Klinik",
      desc: isEn
        ? "Tailored for veterinary doctors, vaccinations, pet grooming, hospitalization, and WhatsApp bookings."
        : "Untuk dokter hewan, vaksin, grooming, rawat inap, dan booking WhatsApp.",
      tags: ["Booking", "Vaccine", "Vet"],
      thumb: "/assets/themes_thumbs/tema-klinik-hewan-thumbs.svg",
      wizardType: "klinik-hewan",
    },
    {
      id: "creative-summit",
      num: "03",
      name: "Creative Summit",
      category: "event",
      categoryLabel: "Event",
      desc: isEn
        ? "For conference schedules, keynote speakers, event sponsors, and online ticketing."
        : "Untuk agenda, pembicara, sponsor, dan registrasi tiket.",
      tags: ["Ticketing", "Agenda", "Speaker"],
      thumb: "/assets/themes_thumbs/tema-event-thumbs.jpg",
      wizardType: "event",
    },
    {
      id: "ebook-launch",
      num: "04",
      name: isEn ? "Ebook & Resource Launch" : "Ebook Launch Kit",
      category: "digital",
      categoryLabel: isEn ? "Ebook" : "Ebook",
      desc: isEn
        ? "Showcase digital guides, chapter bonus lists, social proof, and direct checkout."
        : "Untuk isi produk, bonus, testimoni, dan checkout.",
      tags: ["Sales", "Checkout", "Digital"],
      thumb: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
      wizardType: "ebook",
    },
    {
      id: "webinar-conversion",
      num: "05",
      name: isEn ? "Webinar & Masterclass" : "Webinar Conversion",
      category: "digital",
      categoryLabel: isEn ? "Webinar" : "Webinar",
      desc: isEn
        ? "Highlight class topics, instructor credentials, learning outcomes, and registration forms."
        : "Untuk topik, host, hasil belajar, dan form registrasi.",
      tags: ["Leads", "Form", "Class"],
      thumb: "/assets/themes_thumbs/tema-webinar-thumbs.jpg",
      wizardType: "webinar",
    },
    {
      id: "taste-table",
      num: "06",
      name: "Taste & Table",
      category: "lifestyle",
      categoryLabel: isEn ? "Cafe & Dining" : "Cafe & Resto",
      desc: isEn
        ? "Present food & drink menus, ambient photos, Google Maps location, and WhatsApp reservations."
        : "Untuk menu, suasana, lokasi, dan reservasi WhatsApp.",
      tags: ["Booking", "Menu", "Location"],
      thumb: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
      wizardType: "kuliner",
    },
    {
      id: "studio-drop",
      num: "07",
      name: "Studio Drop",
      category: "lifestyle",
      categoryLabel: "Fashion",
      desc: isEn
        ? "High-impact visual lookbook, curated drop collections, and quick order shop buttons."
        : "Untuk campaign visual, produk pilihan, dan CTA belanja.",
      tags: ["Sales", "Product", "Campaign"],
      thumb: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
      wizardType: "fashion",
    },
  ];

  const filteredTemplates =
    activeFilter === "all"
      ? templates
      : templates.filter((tpl) => tpl.category === activeFilter);

  return (
    <main id="top" className="templates-page">
      {/* ── HERO ── */}
      <section className="templates-hero">
        <div className="container templates-hero-inner reveal">
          <span className="eyebrow" data-i18n="heroEyebrow">{t("heroEyebrow")}</span>
          <h1 data-i18n="heroTitle">{t("heroTitle")}</h1>
          <p data-i18n="heroCopy">{t("heroCopy")}</p>
          <div className="template-hero-meta">
            <span>
              <b>7</b>
              <i data-i18n="readyTemplates">{t("readyTemplates")}</i>
            </span>
            <span>
              <b>4</b>
              <i data-i18n="promotionGoals">{t("promotionGoals")}</i>
            </span>
            <span>
              <b>100%</b>
              <i data-i18n="mobileFriendly">{t("mobileFriendly")}</i>
            </span>
          </div>
        </div>
      </section>

      {/* ── CATALOG ── */}
      <section className="section template-catalog" id="katalog">
        <div className="container">
          <div className="template-catalog-top reveal">
            <div>
              <span className="eyebrow" data-i18n="catalogEyebrow">{t("catalogEyebrow")}</span>
              <h2 data-i18n="catalogTitle">{t("catalogTitle")}</h2>
            </div>
            <div
              className="template-filters"
              id="template-filters"
              role="group"
              aria-label={t("filterLabel")}
              data-i18n-aria-label="filterLabel"
            >
              <button
                className={activeFilter === "all" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("all")}
                aria-pressed={activeFilter === "all"}
                data-i18n="filterAll"
              >
                {t("filterAll")}
              </button>
              <button
                className={activeFilter === "business" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("business")}
                aria-pressed={activeFilter === "business"}
                data-i18n="filterBusiness"
              >
                {t("filterBusiness")}
              </button>
              <button
                className={activeFilter === "event" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("event")}
                aria-pressed={activeFilter === "event"}
              >
                {t("filterEvent")}
              </button>
              <button
                className={activeFilter === "digital" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("digital")}
                aria-pressed={activeFilter === "digital"}
                data-i18n="filterDigital"
              >
                {t("filterDigital")}
              </button>
              <button
                className={activeFilter === "lifestyle" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("lifestyle")}
                aria-pressed={activeFilter === "lifestyle"}
                data-i18n="filterLifestyle"
              >
                {t("filterLifestyle")}
              </button>
            </div>
          </div>

          <div className="template-catalog-grid" id="template-grid">
            {filteredTemplates.map((tpl) => (
              <article key={tpl.id} className="catalog-card reveal" data-category={tpl.category}>
                <Link className="catalog-card-image" href={`/wizard?type=${tpl.wizardType}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tpl.thumb}
                    alt={`Preview template ${tpl.name}`}
                    width="1024"
                    height="1024"
                    loading="lazy"
                  />
                </Link>
                <div className="catalog-card-body">
                  <div className="catalog-card-title">
                    <div>
                      <span>{tpl.categoryLabel}</span>
                      <h3>{tpl.name}</h3>
                    </div>
                    <b>{tpl.num}</b>
                  </div>
                  <p>{tpl.desc}</p>
                  <div className="catalog-tags">
                    {tpl.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <Link href={`/wizard?type=${tpl.wizardType}`} data-i18n="useTemplate">
                    {t("useTemplate")}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <p className="template-empty" id="template-empty" data-i18n="emptyState">
              {t("emptyState")}
            </p>
          )}
        </div>
      </section>

      {/* ── PRINCIPLES ── */}
      <section className="section template-principles">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="principleEyebrow">{t("principleEyebrow")}</span>
            <h2 data-i18n="principleTitle">{t("principleTitle")}</h2>
          </div>
          <div className="template-principle-grid">
            <article className="reveal">
              <span>01</span>
              <h3 data-i18n="principle1Title">{t("principle1Title")}</h3>
              <p data-i18n="principle1Copy">{t("principle1Copy")}</p>
            </article>
            <article className="reveal">
              <span>02</span>
              <h3 data-i18n="principle2Title">{t("principle2Title")}</h3>
              <p data-i18n="principle2Copy">{t("principle2Copy")}</p>
            </article>
            <article className="reveal">
              <span>03</span>
              <h3 data-i18n="principle3Title">{t("principle3Title")}</h3>
              <p data-i18n="principle3Copy">{t("principle3Copy")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section templates-final-cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <span className="eyebrow" data-i18n="ctaEyebrow">{t("ctaEyebrow")}</span>
              <h2 data-i18n="ctaTitle">{t("ctaTitle")}</h2>
              <p data-i18n="ctaCopy">{t("ctaCopy")}</p>
            </div>
            <Link className="btn btn-light" href="/#cara-kerja" data-i18n="viewRecommendation">
              {t("viewRecommendation")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
