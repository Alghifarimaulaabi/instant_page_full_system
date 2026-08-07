"use client";

import React from "react";
import Link from "next/link";
import { CtaButton } from "@/components/marketing/CtaButton";

export default function FeaturesPage() {
  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="features-hero">
        <div className="container features-hero-grid">
          <div className="features-hero-copy reveal">
            <span className="eyebrow" data-i18n="heroEyebrow">Fitur Instan[page]</span>
            <h1 data-i18n="heroTitle">Semua yang kamu butuhkan untuk promosi dalam satu halaman.</h1>
            <p data-i18n="heroCopy">
              Mulai dari rekomendasi template sampai CTA yang jelas, Instan[page] membantu kamu membuat landing page
              tanpa proses yang rumit.
            </p>
            <div className="hero-actions">
              <CtaButton label="Coba Sekarang" showArrow />
              <Link className="btn btn-secondary" href="/#template" data-i18n="viewTemplates">
                Lihat Template
              </Link>
            </div>
          </div>

          <div
            className="features-hero-panel reveal"
            aria-label="Ringkasan fitur"
            data-i18n-aria-label="featureSummary"
          >
            <div className="feature-panel-top">
              <span data-i18n="panelLabel">Landing page kamu</span>
              <b data-i18n="readyStatus">Siap dipromosikan</b>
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
                <b data-i18n="mobileReady">Mobile-ready</b>
              </span>
              <span>
                <i>✓</i>
                <b data-i18n="clearCta">CTA jelas</b>
              </span>
              <span>
                <i>✓</i>
                <b data-i18n="fastSetup">Setup cepat</b>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FITUR UTAMA ── */}
      <section className="section features-core">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="coreEyebrow">Fitur utama</span>
            <h2 data-i18n="coreTitle">Dibuat supaya kamu tidak perlu mulai dari nol.</h2>
            <p data-i18n="coreCopy">
              Setiap fitur membantu mengurangi keputusan teknis dan membuatmu lebih fokus pada penawaran.
            </p>
          </div>
          <div className="features-card-grid">
            <article className="product-feature-card reveal">
              <span>01</span>
              <h3 data-i18n="feature1Title">Template siap pakai</h3>
              <p data-i18n="feature1Copy">Struktur halaman sudah disiapkan untuk berbagai kebutuhan promosi.</p>
            </article>
            <article className="product-feature-card reveal">
              <span>02</span>
              <h3 data-i18n="feature2Title">Rekomendasi yang relevan</h3>
              <p data-i18n="feature2Copy">Pilih kebutuhan dan tujuan untuk menemukan template yang lebih cocok.</p>
            </article>
            <article className="product-feature-card reveal">
              <span>03</span>
              <h3 data-i18n="feature3Title">Edit dari dashboard</h3>
              <p data-i18n="feature3Copy">Perbarui konten halaman tanpa harus memahami coding.</p>
            </article>
            <article className="product-feature-card reveal">
              <span>04</span>
              <h3 data-i18n="feature4Title">Responsive otomatis</h3>
              <p data-i18n="feature4Copy">Tampilan tetap rapi saat dibuka dari desktop maupun ponsel.</p>
            </article>
            <article className="product-feature-card reveal">
              <span>05</span>
              <h3 data-i18n="feature5Title">CTA yang fokus</h3>
              <p data-i18n="feature5Copy">Arahkan pengunjung menuju leads, sales, booking, atau ticketing.</p>
            </article>
            <article className="product-feature-card reveal">
              <span>06</span>
              <h3 data-i18n="feature6Title">Siap dibagikan</h3>
              <p data-i18n="feature6Copy">Publikasikan halaman dan gunakan untuk iklan, konten, atau campaign.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── ALUR SEDERHANA ── */}
      <section className="section features-flow">
        <div className="container">
          <div className="features-flow-heading reveal">
            <div className="section-heading">
              <span className="eyebrow" data-i18n="flowEyebrow">Alur sederhana</span>
              <h2 data-i18n="flowTitle">Dari ide sampai halaman siap jalan.</h2>
            </div>
            <p data-i18n="flowCopy">
              Tidak ada editor rumit atau halaman kosong. Mulai dengan konteks bisnis yang sudah kamu pahami.
            </p>
          </div>
          <div className="features-flow-list">
            <article className="feature-flow-step reveal">
              <strong>01</strong>
              <div>
                <h3 data-i18n="flow1Title">Jawab dua pertanyaan</h3>
                <p data-i18n="flow1Copy">Tentukan jenis halaman dan hasil yang ingin dicapai.</p>
              </div>
            </article>
            <article className="feature-flow-step reveal">
              <strong>02</strong>
              <div>
                <h3 data-i18n="flow2Title">Pilih rekomendasi</h3>
                <p data-i18n="flow2Copy">Bandingkan template yang sesuai dengan kebutuhanmu.</p>
              </div>
            </article>
            <article className="feature-flow-step reveal">
              <strong>03</strong>
              <div>
                <h3 data-i18n="flow3Title">Sesuaikan dan publikasikan</h3>
                <p data-i18n="flow3Copy">Isi konten, periksa CTA, lalu bagikan halaman promosimu.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── OUTCOMES ── */}
      <section className="section features-outcomes">
        <div className="container features-outcomes-grid">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="outcomeEyebrow">Satu halaman, satu tujuan</span>
            <h2 data-i18n="outcomeTitle">Pilih hasil yang penting untuk bisnismu.</h2>
            <p data-i18n="outcomeCopy">Struktur dan CTA dapat diarahkan untuk kebutuhan promosi yang berbeda.</p>
          </div>
          <div className="outcome-grid reveal">
            <article>
              <span>↗</span>
              <h3>Leads</h3>
              <p data-i18n="leadsCopy">Kumpulkan calon pelanggan yang tertarik.</p>
            </article>
            <article>
              <span>↗</span>
              <h3>Sales</h3>
              <p data-i18n="salesCopy">Jelaskan penawaran dan arahkan pembelian.</p>
            </article>
            <article>
              <span>↗</span>
              <h3>Booking</h3>
              <p data-i18n="bookingCopy">Permudah pelanggan membuat janji.</p>
            </article>
            <article>
              <span>↗</span>
              <h3>Ticketing</h3>
              <p data-i18n="ticketingCopy">Dorong registrasi dan penjualan tiket.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section features-final-cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <span className="eyebrow" data-i18n="ctaEyebrow">Mulai tanpa halaman kosong</span>
              <h2 data-i18n="ctaTitle">Temukan template yang cocok untuk promosimu.</h2>
              <p data-i18n="ctaCopy">Jawab dua pertanyaan singkat dan lihat rekomendasi Instan[page].</p>
            </div>
            <CtaButton label="Coba Sekarang →" variant="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
