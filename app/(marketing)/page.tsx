"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CtaButton } from "@/components/marketing/CtaButton";

const templatesData = [
  {
    id: "klinik-gigi",
    name: "Klinik Gigi Promo",
    desc: "Template untuk promo layanan, booking pasien, benefit, testimoni, dan CTA WhatsApp dalam satu flow yang rapi.",
    thumb: "/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
    benefits: ["Optimized for Patient Booking", "WhatsApp Lead Generation", "Mobile Responsive"],
  },
  {
    id: "klinik-hewan",
    name: "Klinik Hewan Promo",
    desc: "Template untuk layanan klinik hewan, perawatan pet, promo konsultasi, dan janji temu dokter.",
    thumb: "/assets/themes_thumbs/tema-klinik-hewan-thumbs.svg",
    benefits: ["Pet Service Showcase", "Easy Appointment Booking", "Clean & Friendly Layout"],
  },
  {
    id: "ebook",
    name: "Ebook & Digital Promo",
    desc: "Template untuk penjualan produk digital, daftar isi, garansi, dan langsung pesan via WhatsApp.",
    thumb: "/assets/themes_thumbs/tema-ebook-thumbs.jpg",
    benefits: ["Digital Product Conversion", "Chapter Outline Section", "Instant Order Flow"],
  },
  {
    id: "webinar",
    name: "Webinar & Event Promo",
    desc: "Template untuk pendaftaran webinar, profil pembicara, materi, dan registrasi pendaftaran.",
    thumb: "/assets/themes_thumbs/tema-webinar-thumbs.jpg",
    benefits: ["Speaker Profile Highlights", "Schedule Timeline", "Fast Registration CTA"],
  },
  {
    id: "cafe",
    name: "Cafe & Kuliner Promo",
    desc: "Template untuk cafe, resto, daftar menu terlaris, promo lokasi, dan pemesanan tempat.",
    thumb: "/assets/themes_thumbs/tema-cafe-thumbs.jpg",
    benefits: ["Menu Gallery Layout", "Location & Directions", "Reservation Integration"],
  },
  {
    id: "fashion",
    name: "Fashion & Brand Promo",
    desc: "Template untuk rilisan koleksi baru, katalog gambar, testimoni, dan tombol order instan.",
    thumb: "/assets/themes_thumbs/tema-fashion-thumbs.jpg",
    benefits: ["Lookbook Photo Grid", "Product Highlights", "Direct Order Button"],
  },
];

export default function HomePage() {
  // Question step choices state
  const [choiceType, setChoiceType] = useState("product");
  const [choiceGoal, setChoiceGoal] = useState("leads");

  // Showcase slider state
  const [activeTemplateIdx, setActiveTemplateIdx] = useState(0);

  // Currency toggle state
  const [currency, setCurrency] = useState<"idr" | "usd">("idr");

  const currentTemplate = templatesData[activeTemplateIdx];

  const handlePrevTemplate = () => {
    setActiveTemplateIdx((prev) => (prev > 0 ? prev - 1 : templatesData.length - 1));
  };

  const handleNextTemplate = () => {
    setActiveTemplateIdx((prev) => (prev < templatesData.length - 1 ? prev + 1 : 0));
  };

  const typeLabels: Record<string, string> = {
    product: "produk",
    service: "jasa",
    event: "event",
    class: "kelas",
    campaign: "campaign",
  };

  const goalLabels: Record<string, string> = {
    leads: "leads",
    sales: "sales",
    booking: "booking",
    ticketing: "ticketing",
  };

  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <span className="eyebrow" data-i18n="heroEyebrow">
              Partner promosi online kamu
            </span>
            <h1 data-i18n="heroTitle">Bikin landing page jadi cepat, rapi, dan siap dipromosikan.</h1>
            <p data-i18n="heroCopy">
              Pakai Instan[page]. Nggak perlu mulai dari nol. Pilih kebutuhan promosi kamu, lihat rekomendasi
              template, lalu coba halaman yang cocok untuk bisnismu.
            </p>
            <div className="hero-actions">
              <CtaButton label="Coba Sekarang" showArrow />
              <a className="btn btn-secondary" href="#template" data-i18n="viewTemplates">
                Lihat Template
              </a>
            </div>
            <div className="microcopy">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m5 12 4 4L19 6" />
              </svg>
              <span data-i18n="heroMicrocopy">Tanpa coding. Tanpa ribet. Fokus untuk promosi.</span>
            </div>
            <div className="chips" aria-label="Kebutuhan promosi">
              <span className="chip" data-i18n="typeProduct">Produk</span>
              <span className="chip" data-i18n="typeService">Jasa</span>
              <span className="chip">Event</span>
              <span className="chip" data-i18n="typeClass">Kelas</span>
              <span className="chip">Campaign</span>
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
              <span data-i18n="leadsToday">Leads hari ini</span>
              <strong>324</strong>
              <b>↗ +42%</b>
            </div>
            <div className="metric-card metric-two">
              <span data-i18n="salesWeek">Sales minggu ini</span>
              <strong data-i18n="increased">Naik</strong>
              <b>↗ +187%</b>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY LANDING PAGE ── */}
      <section className="section why" id="fitur">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="whyEyebrow">Kenapa landing page?</span>
            <h2 data-i18n="whyTitle">Landing page lebih fokus dan lebih cepat.</h2>
            <p data-i18n="whyCopy">
              Saat orang datang dari iklan atau kontenmu, bawa mereka ke halaman yang menjelaskan satu penawaran
              dengan jelas—tanpa distraksi.
            </p>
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
              <h3 data-i18n="featureFocusTitle">Lebih Fokus</h3>
              <p data-i18n="featureFocusCopy">
                Satu halaman, satu penawaran, satu CTA. Pengunjung langsung tahu harus melakukan apa.
              </p>
            </article>
            <article className="feature-card reveal">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <path d="M3 9h18M7 6.5h.01" />
                </svg>
              </div>
              <h3 data-i18n="featureWebsiteTitle">vs Website</h3>
              <p data-i18n="featureWebsiteCopy">
                Website lengkap bagus, tapi landing page lebih cepat dibuat dan lebih tajam untuk campaign.
              </p>
            </article>
            <article className="feature-card reveal">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="8" cy="8" r="4" />
                  <circle cx="16" cy="16" r="4" />
                  <path d="m11 11 2 2" />
                </svg>
              </div>
              <h3 data-i18n="featureSocialTitle">vs Sosmed</h3>
              <p data-i18n="featureSocialCopy">
                Sosmed ramai dan cepat berganti. Landing page merapikan seluruh cerita penawaranmu.
              </p>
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
              <h3 data-i18n="featureLinktreeTitle">vs Linktree</h3>
              <p data-i18n="featureLinktreeCopy">
                Linktree mengumpulkan link. Landing page menjelaskan, meyakinkan, dan mengarahkan aksi.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── CARA KERJA ── */}
      <section className="section" id="cara-kerja">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="howEyebrow">Cara kerja Instan[page]</span>
            <h2 data-i18n="howTitle">Mulai dari dua pertanyaan utama.</h2>
            <p data-i18n="howCopy">
              Kami membantu menganalisa kebutuhan dan tujuanmu, lalu menyarankan halaman yang lebih relevan—bukan
              membuatmu tersesat di editor yang rumit.
            </p>
          </div>
          <div className="how-grid">
            <article className="question-card reveal">
              <span className="step-number">01</span>
              <h3 data-i18n="questionTypeTitle">Mau bikin landing page buat apa nih?</h3>
              <p data-i18n="questionTypeCopy">Pilih jenis halaman promosi yang ingin kamu buat.</p>
              <div className="choice-group" data-choice-group="type">
                {[
                  { key: "product", label: "Produk" },
                  { key: "service", label: "Jasa" },
                  { key: "event", label: "Event" },
                  { key: "class", label: "Kelas" },
                  { key: "campaign", label: "Campaign" },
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
              <h3 data-i18n="questionGoalTitle">Mau hasilnya kayak gimana sih?</h3>
              <p data-i18n="questionGoalCopy">Tentukan tujuan paling penting dari halamanmu.</p>
              <div className="choice-group" data-choice-group="goal">
                {[
                  { key: "leads", label: "Leads" },
                  { key: "sales", label: "Sales" },
                  { key: "booking", label: "Booking" },
                  { key: "ticketing", label: "Ticketing" },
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
                <span className="eyebrow" data-i18n="resultEyebrow">Setelah itu</span>
                <h3 data-i18n="resultTitle">Kami rekomendasikan template yang cocok.</h3>
                <p id="recommendation-copy">
                  Rekomendasi untuk {typeLabels[choiceType] || choiceType} dengan tujuan {goalLabels[choiceGoal] || choiceGoal}.
                </p>
              </div>
              <CtaButton label="Lihat Rekomendasi →" variant="light" />
            </article>
          </div>
        </div>
      </section>

      {/* ── SHOWCASE TEMPLATE ── */}
      <section className="section showcase" id="template">
        <div className="container">
          <div className="showcase-top">
            <div className="section-heading reveal">
              <span className="eyebrow" data-i18n="showcaseEyebrow">Showcase template</span>
              <h2 data-i18n="showcaseTitle">Pilihan template menarik yang siap pakai untuk promosi.</h2>
              <p data-i18n="showcaseCopy">
                Setiap template punya alur yang sudah dipikirkan—dari hero, benefit, bukti sosial, sampai CTA.
              </p>
            </div>
            <div className="slider-controls reveal">
              <button
                className="icon-btn"
                id="prev-template"
                type="button"
                onClick={handlePrevTemplate}
                aria-label="Template sebelumnya"
              >
                ←
              </button>
              <button
                className="icon-btn"
                id="next-template"
                type="button"
                onClick={handleNextTemplate}
                aria-label="Template berikutnya"
              >
                →
              </button>
            </div>
          </div>

          <div className="category-row reveal" id="category-row" aria-label="Kategori template">
            {templatesData.map((tpl, i) => (
              <button
                key={tpl.id}
                type="button"
                className={`choice ${i === activeTemplateIdx ? "active" : ""}`}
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
              <span className="featured-label" data-i18n="featuredTemplate">Featured Template</span>
              <h3 id="template-name">{currentTemplate.name}</h3>
              <p id="template-description">{currentTemplate.desc}</p>
              <ul className="benefits" id="template-benefits">
                {currentTemplate.benefits.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </ul>
              <div className="template-meta">
                <CtaButton label="Coba Template" variant="light" />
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
            <span className="eyebrow" data-i18n="promoEyebrow">Promo terbatas</span>
            <h2 data-i18n="promoTitle">Diskon launching untuk kamu yang mulai lebih cepat.</h2>
            <p data-i18n="promoCopy">
              Pakai Instan[page] sekarang dan hemat biaya pembuatan landing page pertamamu. Kuota promo tersedia
              untuk pengguna awal.
            </p>
            <a className="btn btn-light" href="#harga" data-i18n="claimPromo">
              Ambil Promo →
            </a>
          </div>
          <aside className="promo-offer">
            <small data-i18n="launchDiscount">Diskon Launching</small>
            <strong>40% OFF</strong>
            <p data-i18n="promoTerms">
              Berlaku untuk aktivasi pertama selama kuota pengguna awal masih tersedia.
            </p>
            <div className="promo-rule" />
            <div className="promo-note">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 8v4l3 3" />
                <circle cx="12" cy="12" r="9" />
              </svg>
              <span data-i18n="promoNote">Tanpa countdown palsu. Ketersediaan dicek saat checkout.</span>
            </div>
          </aside>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="section" id="harga">
        <div className="container">
          <div className="pricing-top">
            <div className="section-heading reveal">
              <span className="eyebrow" data-i18n="pricingEyebrow">Harga</span>
              <h2 data-i18n="pricingTitle">Pilih paket sesuai kebutuhan promosi online kamu.</h2>
              <p data-i18n="pricingCopy">
                Paket sederhana untuk memaksimalkan bisnis kamu melalui halaman yang fokus, profesional, dan siap jalan.
              </p>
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
              <span className="plan-label" data-i18n="plan1">Paket 1</span>
              <h3>Starter</h3>
              <div className="price">
                <strong>{currency === "idr" ? "Rp 99rb" : "$6"}</strong>
                <span data-i18n="per3Months">/3 bulan</span>
              </div>
              <p className="plan-description" data-i18n="starterDescription">Untuk mulai cepat</p>
              <ul className="plan-benefits">
                <li data-i18n="starterBenefit1">✓ Landing page aktif</li>
                <li data-i18n="starterBenefit2">✓ Template siap pakai</li>
                <li data-i18n="starterBenefit3">✓ Edit dari dashboard</li>
                <li>✓ Subdomain Instan[page]</li>
              </ul>
              <CtaButton label="Pilih Paket" variant="secondary" />
            </article>

            <article className="pricing-card featured reveal">
              <span className="plan-label" data-i18n="plan2">Paket 2</span>
              <span className="recommended" data-i18n="recommended">Direkomendasikan</span>
              <h3>Growth</h3>
              <div className="price">
                <strong>{currency === "idr" ? "Rp 249rb" : "$15"}</strong>
                <span data-i18n="per3Months">/3 bulan</span>
              </div>
              <p className="plan-description" data-i18n="growthDescription">Paling fleksibel</p>
              <ul className="plan-benefits">
                <li data-i18n="growthBenefit1">✓ Semua fitur Starter</li>
                <li>✓ Custom domain</li>
                <li data-i18n="growthBenefit3">✓ Insight performa halaman</li>
                <li data-i18n="growthBenefit4">✓ Hilangkan branding</li>
              </ul>
              <CtaButton label="Pilih Paket" variant="primary" />
            </article>

            <article className="pricing-card reveal">
              <span className="plan-label" data-i18n="plan3">Paket 3</span>
              <h3>Pro</h3>
              <div className="price">
                <strong>{currency === "idr" ? "Rp 799rb" : "$49"}</strong>
                <span data-i18n="perYear">/tahun</span>
              </div>
              <p className="plan-description" data-i18n="proDescription">Untuk kebutuhan lebih serius</p>
              <ul className="plan-benefits">
                <li data-i18n="proBenefit1">✓ Semua fitur Growth</li>
                <li data-i18n="proBenefit2">✓ Hingga 5 landing page</li>
                <li data-i18n="proBenefit3">✓ Prioritas bantuan</li>
                <li data-i18n="proBenefit4">✓ Integrasi lanjutan</li>
              </ul>
              <CtaButton label="Pilih Paket" variant="secondary" />
            </article>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section" id="cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <h2 data-i18n="ctaTitle">Siap bikin halaman promosi pertamamu?</h2>
              <p data-i18n="ctaCopy">
                Lihat rekomendasi halaman yang cocok dan mulai dari template—bukan dari halaman kosong.
              </p>
            </div>
            <CtaButton label="Coba Sekarang →" variant="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
