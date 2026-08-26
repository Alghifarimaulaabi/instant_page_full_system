"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CtaButton } from "@/components/marketing/CtaButton";

const catalogTemplates = [
  {
    id: "klinik-gigi",
    name: "Klinik Gigi Promo",
    category: "business",
    categoryLabel: "Klinik",
    num: "01",
    desc: "Untuk layanan, booking pasien, benefit, dan CTA WhatsApp.",
    thumb: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
    tags: ["Booking", "WhatsApp", "Service"],
  },
  {
    id: "klinik-hewan",
    name: "Klinik Hewan Care",
    category: "business",
    categoryLabel: "Klinik",
    num: "02",
    desc: "Untuk dokter hewan, vaksin, grooming, rawat inap, dan booking WhatsApp.",
    thumb: "/assets/themes_thumbs/tema-klinik-hewan-thumbs.svg",
    tags: ["Booking", "Vaccine", "Vet"],
  },
  {
    id: "event",
    name: "Creative Summit",
    category: "event",
    categoryLabel: "Event",
    num: "03",
    desc: "Untuk agenda, pembicara, sponsor, dan registrasi tiket.",
    thumb: "/assets/themes_thumbs/tema-event-thumbs.jpg",
    tags: ["Ticketing", "Agenda", "Speaker"],
  },
  {
    id: "ebook",
    name: "Ebook Launch Kit",
    category: "digital",
    categoryLabel: "Ebook",
    num: "04",
    desc: "Untuk isi produk, bonus, testimoni, dan checkout.",
    thumb: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
    tags: ["Sales", "Checkout", "Digital"],
  },
  {
    id: "webinar",
    name: "Webinar Conversion",
    category: "digital",
    categoryLabel: "Webinar",
    num: "05",
    desc: "Untuk topik, host, hasil belajar, dan form registrasi.",
    thumb: "/assets/themes_thumbs/tema-webinar-thumbs.jpg",
    tags: ["Leads", "Form", "Class"],
  },
  {
    id: "cafe",
    name: "Taste & Table",
    category: "lifestyle",
    categoryLabel: "Cafe & Resto",
    num: "06",
    desc: "Untuk menu, suasana, lokasi, dan reservasi WhatsApp.",
    thumb: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
    tags: ["Booking", "Menu", "Location"],
  },
  {
    id: "fashion",
    name: "Studio Drop",
    category: "lifestyle",
    categoryLabel: "Fashion",
    num: "07",
    desc: "Untuk campaign visual, produk pilihan, dan CTA belanja.",
    thumb: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
    tags: ["Sales", "Product", "Campaign"],
  },
];

export default function TemplateCatalogPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredTemplates = activeFilter === "all"
    ? catalogTemplates
    : catalogTemplates.filter((t) => t.category === activeFilter);

  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="templates-hero">
        <div className="container templates-hero-inner reveal">
          <span className="eyebrow" data-i18n="heroEyebrow">Katalog template</span>
          <h1 data-i18n="heroTitle">Mulai dari template, bukan halaman kosong.</h1>
          <p data-i18n="heroCopy">
            Pilih tampilan yang sesuai dengan kebutuhan promosimu. Setiap template sudah memiliki alur yang fokus,
            responsive, dan siap disesuaikan.
          </p>
          <div className="template-hero-meta">
            <span>
              <b>7</b>
              <i data-i18n="readyTemplates">Template siap pakai</i>
            </span>
            <span>
              <b>4</b>
              <i data-i18n="promotionGoals">Tujuan promosi</i>
            </span>
            <span>
              <b>100%</b>
              <i data-i18n="mobileFriendly">Mobile-friendly</i>
            </span>
          </div>
        </div>
      </section>

      {/* ── KATALOG ── */}
      <section className="section template-catalog" id="katalog">
        <div className="container">
          <div className="template-catalog-top reveal">
            <div>
              <span className="eyebrow" data-i18n="catalogEyebrow">Temukan yang cocok</span>
              <h2 data-i18n="catalogTitle">Template untuk berbagai jenis promosi.</h2>
            </div>
            <div
              className="template-filters"
              id="template-filters"
              role="group"
              aria-label="Filter template"
              data-i18n-aria-label="filterLabel"
            >
              <button
                className={activeFilter === "all" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("all")}
                aria-pressed={activeFilter === "all"}
                data-i18n="filterAll"
              >
                Semua
              </button>
              <button
                className={activeFilter === "business" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("business")}
                aria-pressed={activeFilter === "business"}
                data-i18n="filterBusiness"
              >
                Bisnis & Jasa
              </button>
              <button
                className={activeFilter === "event" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("event")}
                aria-pressed={activeFilter === "event"}
              >
                Event
              </button>
              <button
                className={activeFilter === "digital" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("digital")}
                aria-pressed={activeFilter === "digital"}
                data-i18n="filterDigital"
              >
                Produk Digital
              </button>
              <button
                className={activeFilter === "lifestyle" ? "active" : ""}
                type="button"
                onClick={() => setActiveFilter("lifestyle")}
                aria-pressed={activeFilter === "lifestyle"}
              >
                Lifestyle
              </button>
            </div>
          </div>

          <div className="template-catalog-grid" id="template-grid">
            {filteredTemplates.map((tpl) => (
              <article key={tpl.id} className="catalog-card reveal" data-category={tpl.category}>
                <Link className="catalog-card-image" href="/harga">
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
                  <Link href="/harga" data-i18n="useTemplate">
                    Gunakan Template →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          {filteredTemplates.length === 0 && (
            <p className="template-empty" id="template-empty" data-i18n="emptyState">
              Belum ada template pada kategori ini.
            </p>
          )}
        </div>
      </section>

      {/* ── PRINCIPLES ── */}
      <section className="section template-principles">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="principleEyebrow">Bukan sekadar tampilan</span>
            <h2 data-i18n="principleTitle">Setiap template punya alur yang sudah dipikirkan.</h2>
          </div>
          <div className="template-principle-grid">
            <article className="reveal">
              <span>01</span>
              <h3 data-i18n="principle1Title">Hero yang jelas</h3>
              <p data-i18n="principle1Copy">Pengunjung langsung memahami penawaran utama.</p>
            </article>
            <article className="reveal">
              <span>02</span>
              <h3 data-i18n="principle2Title">Benefit yang mudah dipindai</h3>
              <p data-i18n="principle2Copy">Informasi penting tersusun tanpa membuat halaman terasa ramai.</p>
            </article>
            <article className="reveal">
              <span>03</span>
              <h3 data-i18n="principle3Title">CTA yang terarah</h3>
              <p data-i18n="principle3Copy">Setiap halaman membantu pengunjung mengambil langkah berikutnya.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section templates-final-cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <span className="eyebrow" data-i18n="ctaEyebrow">Belum tahu harus pilih yang mana?</span>
              <h2 data-i18n="ctaTitle">Kami bantu rekomendasikan template yang lebih cocok.</h2>
              <p data-i18n="ctaCopy">Tentukan kebutuhan dan tujuan promosimu dalam dua langkah singkat.</p>
            </div>
            <CtaButton label="Lihat Rekomendasi →" variant="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
