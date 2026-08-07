"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CtaButton } from "@/components/marketing/CtaButton";

export default function PricingPage() {
  const [currency, setCurrency] = useState<"idr" | "usd">("idr");

  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="pricing-page-hero">
        <div className="container pricing-page-hero-inner reveal">
          <span className="eyebrow" data-i18n="heroEyebrow">Harga sederhana</span>
          <h1 data-i18n="heroTitle">Pilih paket yang sesuai dengan langkah bisnismu.</h1>
          <p data-i18n="heroCopy">
            Mulai dengan kebutuhan hari ini. Semua paket dirancang supaya kamu bisa membuat halaman promosi tanpa proses
            yang rumit.
          </p>
          <div
            className="currency-toggle pricing-page-currency"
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
      </section>

      {/* ── PLANS ── */}
      <section className="pricing-page-plans">
        <div className="container pricing-grid">
          <article className="pricing-card reveal">
            <span className="plan-label" data-i18n="plan1">Paket 1</span>
            <h2>Starter</h2>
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
            <CtaButton label="Pilih Starter" variant="secondary" />
          </article>

          <article className="pricing-card featured reveal">
            <span className="plan-label" data-i18n="plan2">Paket 2</span>
            <span className="recommended" data-i18n="recommended">Direkomendasikan</span>
            <h2>Growth</h2>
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
            <CtaButton label="Pilih Growth" variant="primary" />
          </article>

          <article className="pricing-card reveal">
            <span className="plan-label" data-i18n="plan3">Paket 3</span>
            <h2>Pro</h2>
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
            <CtaButton label="Pilih Pro" variant="secondary" />
          </article>
        </div>
        <p className="pricing-fixed-note container" data-i18n="currencyNote">
          Harga USD merupakan nilai tetap, bukan konversi kurs harian.
        </p>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="section pricing-comparison">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="compareEyebrow">Bandingkan paket</span>
            <h2 data-i18n="compareTitle">Lihat fitur yang kamu dapatkan.</h2>
            <p data-i18n="compareCopy">
              Pilih berdasarkan jumlah halaman dan fleksibilitas yang dibutuhkan bisnismu.
            </p>
          </div>
          <div className="comparison-table-wrap reveal">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th data-i18n="featureColumn">Fitur</th>
                  <th>Starter</th>
                  <th>Growth</th>
                  <th>Pro</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-i18n="compareActivePage">Landing page aktif</td>
                  <td>1</td>
                  <td>1</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td data-i18n="compareTemplate">Template siap pakai</td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td data-i18n="compareDashboard">Edit dari dashboard</td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td>Custom domain</td>
                  <td>—</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td data-i18n="compareInsights">Insight performa</td>
                  <td>—</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td data-i18n="compareBranding">Hilangkan branding</td>
                  <td>—</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td data-i18n="compareSupport">Prioritas bantuan</td>
                  <td>—</td>
                  <td>—</td>
                  <td>✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section pricing-faq" id="faq">
        <div className="container pricing-faq-grid">
          <div className="section-heading reveal">
            <span className="eyebrow">FAQ</span>
            <h2 data-i18n="faqTitle">Pertanyaan sebelum memilih paket.</h2>
            <p data-i18n="faqCopy">Informasi dasar untuk membantu kamu menentukan paket yang sesuai.</p>
          </div>
          <div className="faq-list reveal">
            <details open>
              <summary data-i18n="faq1Question">Apakah saya perlu bisa coding?</summary>
              <p data-i18n="faq1Answer">
                Tidak. Instan[page] dirancang agar konten dapat disesuaikan tanpa memahami coding.
              </p>
            </details>
            <details>
              <summary data-i18n="faq2Question">Apakah paket bisa ditingkatkan?</summary>
              <p data-i18n="faq2Answer">
                Bisa. Kamu dapat memilih paket yang lebih sesuai saat kebutuhan promosimu berkembang.
              </p>
            </details>
            <details>
              <summary data-i18n="faq3Question">Apa perbedaan subdomain dan custom domain?</summary>
              <p data-i18n="faq3Answer">
                Subdomain memakai alamat Instan[page], sedangkan custom domain memakai domain milik bisnismu sendiri.
              </p>
            </details>
            <details>
              <summary data-i18n="faq4Question">Apakah harga USD mengikuti kurs?</summary>
              <p data-i18n="faq4Answer">
                Tidak. Nilai USD yang ditampilkan adalah harga tetap untuk tampilan mata uang USD.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section pricing-final-cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <span className="eyebrow" data-i18n="ctaEyebrow">Masih ingin melihat contoh?</span>
              <h2 data-i18n="ctaTitle">Pilih template sebelum menentukan paket.</h2>
              <p data-i18n="ctaCopy">Jelajahi katalog dan temukan tampilan yang sesuai dengan kebutuhan promosimu.</p>
            </div>
            <Link className="btn btn-light" href="/#template" data-i18n="viewTemplates">
              Lihat Template →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
